import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { convertPrompts, parseInputs, runAll } from "../legacy/converters/index";
import { exportEvals } from "../legacy/converters/exporter";
import { DEPRECATIONS_CHECKED, SHUTDOWNS } from "../legacy/converters/deprecations";
import type { InputFile } from "../legacy/converters/types";
import { DATA, createScanner, summarize, type Finding } from "../scanner/index";

const VERSION = "0.2.0";

const HELP = `retire-radar ${VERSION}
Paste your code and see which AI models, endpoints and features are retired or retiring, with the provider's date, replacement and source. Runs locally. Free and open source.

Usage:
  retire-radar scan <path...|-> [--json] [--today YYYY-MM-DD] [--no-fail]
                                                                 Scan files/folders (or stdin with -) against the bundled
                                                                 deprecations.json. Exits 1 if anything is flagged, unless --no-fail.

Legacy commands (OpenAI Evals / prompt-object migration, shut down 2026-11-30):
  retire-radar export  --out <dir> [--max-output-items N]          Download evals, runs, output items and datasets (GET requests only).
                                                                 Needs OPENAI_API_KEY (optional: OPENAI_PROJECT, OPENAI_ORG, OPENAI_BASE_URL).
  retire-radar convert <path...> --out <dir>                      Evals export -> promptfoo projects (+ prompt objects -> code if present).
        [--replace-deprecated] [--provider-prefix openai]
  retire-radar prompts <path...> --out <dir>                      Prompt objects (JSON) or .txt/.md prompts -> TypeScript + Python code.
  retire-radar models                                              Print the bundled OpenAI model-shutdown table used by the converters.
  retire-radar --help | --version

The \`openai-exit-kit\` command is the same binary (the npm package is still published under that name).
Nothing is uploaded anywhere. 'scan', 'convert' and 'prompts' never call an API.
`;

function walk(p: string, out: string[] = []): string[] {
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const n of readdirSync(p).sort()) {
      if (n === "node_modules" || n.startsWith(".")) continue;
      walk(join(p, n), out);
    }
  } else out.push(p);
  return out;
}

function readInputs(paths: string[], includeText: boolean): InputFile[] {
  const files: InputFile[] = [];
  for (const p of paths) {
    const root = resolve(p);
    const isDir = statSync(root).isDirectory();
    for (const f of walk(root)) {
      if (!/\.(json|jsonl|txt|md)$/i.test(f)) continue;
      if (!includeText && /\.(txt|md)$/i.test(f)) continue;
      files.push({ name: isDir ? relative(root, f) || f : f.split("/").pop()!, text: readFileSync(f, "utf8") });
    }
  }
  return files;
}

function writeAll(outDir: string, files: { path: string; content: string }[]): void {
  for (const f of files) {
    const dest = join(outDir, f.path);
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, f.content);
  }
}

interface Args { positional: string[]; flags: Record<string, string | true> }
function parseArgs(argv: string[]): Args {
  const positional: string[] = [];
  const flags: Record<string, string | true> = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const [k, v] = a.slice(2).split("=");
      if (v !== undefined) flags[k] = v;
      else if (["replace-deprecated", "help", "version", "json", "no-fail"].includes(k)) flags[k] = true;
      else flags[k] = argv[++i] ?? "";
    } else positional.push(a);
  }
  return { positional, flags };
}

const SCAN_SKIP_DIRS = new Set(["node_modules", "dist", "build", "out", "coverage", "target", "vendor"]);
const SCAN_MAX_BYTES = 2_000_000;

function scanFiles(p: string, out: string[] = []): string[] {
  const st = statSync(p);
  if (st.isDirectory()) {
    for (const n of readdirSync(p).sort()) {
      if (n.startsWith(".") || SCAN_SKIP_DIRS.has(n)) continue;
      scanFiles(join(p, n), out);
    }
  } else if (st.size <= SCAN_MAX_BYTES) out.push(p);
  return out;
}

function readStdin(): string {
  try { return readFileSync(0, "utf8"); } catch { return ""; }
}

function runScan(paths: string[], flags: Record<string, string | true>): number {
  if (!paths.length) { process.stderr.write("Give at least one file or folder to scan, or - for stdin.\n"); return 1; }
  let now = new Date();
  if (typeof flags.today === "string") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(flags.today)) { process.stderr.write("--today must be YYYY-MM-DD.\n"); return 1; }
    now = new Date(flags.today + "T12:00:00Z");
  }
  const scanner = createScanner(DATA);
  const findings: Finding[] = [];
  let files = 0;
  for (const p of paths) {
    if (p === "-") { files++; findings.push(...scanner.scan(readStdin(), { now, file: "<stdin>" })); continue; }
    for (const f of scanFiles(resolve(p))) {
      const buf = readFileSync(f);
      if (buf.includes(0)) continue; // binary
      files++;
      findings.push(...scanner.scan(buf.toString("utf8"), { now, file: relative(process.cwd(), f) || f }));
    }
  }
  const sum = summarize(findings);
  if (flags.json === true) {
    process.stdout.write(JSON.stringify({ data_version: DATA.data_version, today: now.toISOString().slice(0, 10), files, ...sum,
      items: sum.items.map((i) => ({ id: i.entry.id, status: i.status, days_until: i.days_until, count: i.count })),
      findings: findings.map((f) => ({ file: f.file, line: f.line, column: f.column, match: f.match, id: f.entry.id, provider: f.entry.provider, item: f.entry.item, kind: f.entry.kind, status: f.status, retire_date: f.entry.retire_date, replacement: f.entry.replacement, source_url: f.entry.source_url })) }, null, 2) + "\n");
  } else {
    for (const f of findings) {
      const when = f.status === "retired" ? `retired ${f.entry.retire_date}` : `retiring ${f.entry.retire_date} (in ${f.days_until} day${f.days_until === 1 ? "" : "s"})`;
      process.stdout.write(`${f.file}:${f.line}:${f.column}  ${f.match}  [${f.entry.provider} ${f.entry.kind}] ${when}  ->  ${f.entry.replacement}\n    source: ${f.entry.source_url}\n`);
    }
    process.stdout.write(`${files} file(s) scanned with deprecations data ${DATA.data_version}: ${sum.total} finding(s), ${sum.retired} retired, ${sum.retiring} retiring.\n`);
  }
  return sum.total && flags["no-fail"] !== true ? 1 : 0;
}

async function main(argv: string[]): Promise<number> {
  const [cmd, ...rest] = argv;
  const { positional, flags } = parseArgs(rest);
  if (!cmd || cmd === "--help" || cmd === "-h" || flags.help) { process.stdout.write(HELP); return cmd ? 0 : 1; }
  if (cmd === "--version" || flags.version) { process.stdout.write(VERSION + "\n"); return 0; }

  if (cmd === "models") {
    process.stdout.write(`OpenAI model shutdown table (from data/deprecations.json, sources read ${DEPRECATIONS_CHECKED}; re-check the official page):\n`);
    for (const s of SHUTDOWNS) process.stdout.write(`${s.date}  ${s.ids.join(", ")}${s.replacement ? `  ->  ${s.replacement}` : ""}\n`);
    return 0;
  }

  if (cmd === "scan") return runScan(positional, flags);

  const out = typeof flags.out === "string" && flags.out ? flags.out : "";
  if (!out) { process.stderr.write("Missing --out <dir>.\n\n" + HELP); return 1; }

  if (cmd === "export") {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) { process.stderr.write("Set OPENAI_API_KEY (a key for the project that owns the evals). The key is only sent to the API base URL.\n"); return 1; }
    const outDir = resolve(out);
    const r = await exportEvals({
      apiKey,
      baseUrl: process.env.OPENAI_BASE_URL,
      project: process.env.OPENAI_PROJECT,
      organization: process.env.OPENAI_ORG,
      maxOutputItems: typeof flags["max-output-items"] === "string" ? Number(flags["max-output-items"]) : undefined,
      write: (p, c) => { const d = join(outDir, p); mkdirSync(dirname(d), { recursive: true }); writeFileSync(d, c); },
      log: (m) => process.stdout.write(m + "\n"),
    });
    for (const w of r.warnings) process.stderr.write(`warning: ${w}\n`);
    process.stdout.write(`Done: ${r.evals} eval(s), ${r.runs} run(s), ${r.outputItems} output item(s), ${r.datasetFiles} dataset file(s) -> ${outDir}\nNext: retire-radar convert ${out} --out promptfoo-out\n`);
    return 0;
  }

  if (cmd === "convert") {
    if (!positional.length) { process.stderr.write("Give at least one file or folder to convert.\n"); return 1; }
    const inputs = readInputs(positional, false);
    const res = runAll(inputs, { replaceDeprecated: flags["replace-deprecated"] === true, providerPrefix: typeof flags["provider-prefix"] === "string" ? flags["provider-prefix"] : undefined });
    if (!res.files.length) { process.stderr.write(res.summary.join("\n") + "\n"); for (const w of res.warnings) process.stderr.write(`warning: ${w}\n`); return 1; }
    writeAll(resolve(out), res.files);
    for (const s of res.summary) process.stdout.write(s + "\n");
    for (const w of res.warnings) process.stderr.write(`warning: ${w}\n`);
    process.stdout.write(`Wrote ${res.files.length} files to ${resolve(out)}. Start with promptfoo/MIGRATION_REPORT.md.\n`);
    return 0;
  }

  if (cmd === "prompts") {
    if (!positional.length) { process.stderr.write("Give at least one file or folder.\n"); return 1; }
    const parsed = parseInputs(readInputs(positional, true));
    const res = convertPrompts(parsed.promptObjects, parsed.promptTexts);
    if (!res.prompts.length) { process.stderr.write("No prompt objects found.\n"); return 1; }
    writeAll(resolve(out), res.files);
    process.stdout.write(`${res.prompts.length} prompt(s) -> ${resolve(out)} (ts/, py/, prompts-manifest.json, MIGRATION_PROMPTS.md)\n`);
    for (const w of [...parsed.warnings, ...res.warnings]) process.stderr.write(`warning: ${w}\n`);
    return 0;
  }

  process.stderr.write(`Unknown command: ${cmd}\n\n${HELP}`);
  return 1;
}

main(process.argv.slice(2)).then(
  (code) => process.exit(code),
  (err) => { process.stderr.write(`error: ${(err as Error).message}\n`); process.exit(1); },
);
