import { DATA, createScanner, summarize, type Finding } from "../src/scanner/index";

const $ = <T extends HTMLElement>(id: string): T => {
  const el = document.getElementById(id);
  if (!el) throw new Error(`missing #${id}`);
  return el as T;
};

const scanner = createScanner(DATA);
const input = $<HTMLTextAreaElement>("input");
const asof = $<HTMLInputElement>("asof");

const SAMPLE = `# config.yaml
llm:
  default_model: gpt-5            # main chat model
  fast_model: gpt-5-mini
  vision_model: gpt-4o-2024-08-06
  fallback: claude-sonnet-4-5
  embeddings: gemini-embedding-001

// app.ts
const r = await client.responses.create({ model: "o3", prompt: { id: "pmpt_abc123def456" } });
await fetch("https://api.openai.com/v1/assistants", { headers: { "OpenAI-Beta": "assistants=v2" } });
const tts = await openai.audio.speech.create({ model: "tts-1", voice: "alloy", input });

# these are fine (not on any list): gpt-5.1-mini-new, claude-sonnet-5-5, gemini-4-carbon
`;

const counts = DATA.entries.reduce<Record<string, number>>((m, e) => ((m[e.provider] = (m[e.provider] ?? 0) + 1), m), {});
$("data-meta").textContent = `Data version ${DATA.data_version} (sources read ${DATA.data_date}), ${DATA.entries.length} entries: ${Object.entries(counts).map(([p, n]) => `${p} ${n}`).join(", ")}.`;

function now(): Date {
  return asof.value ? new Date(asof.value + "T12:00:00Z") : new Date();
}

function cell(tr: HTMLTableRowElement, text: string, cls?: string): HTMLTableCellElement {
  const td = document.createElement("td");
  td.textContent = text;
  if (cls) td.className = cls;
  tr.append(td);
  return td;
}

function render(findings: Finding[], scanned: boolean): void {
  const rows = $("rows");
  rows.replaceChildren();
  const table = $<HTMLTableElement>("table");
  if (!scanned) { $("summary").textContent = "Nothing scanned yet."; table.hidden = true; return; }
  const s = summarize(findings);
  $("summary").textContent = s.total
    ? `${s.total} finding(s): ${s.retired} retired, ${s.retiring} retiring, across ${s.items.length} item(s).`
    : "No retired or retiring items found in this text.";
  table.hidden = !s.total;
  for (const f of findings) {
    const tr = document.createElement("tr");
    tr.className = f.status;
    cell(tr, String(f.line));
    const found = cell(tr, "");
    const code = document.createElement("code");
    code.textContent = f.match;
    found.append(code);
    if (f.entry.kind !== "model" || f.match !== f.entry.item) {
      const sm = document.createElement("div");
      sm.className = "muted";
      sm.textContent = `${f.entry.kind}: ${f.entry.item}`;
      found.append(sm);
    }
    cell(tr, f.entry.provider);
    const label = f.status === "retired"
      ? (f.days_until === 0 ? "Retired today" : `Retired ${-f.days_until} day(s) ago`)
      : `Retiring in ${f.days_until} day(s)`;
    cell(tr, label, `status ${f.status}`);
    cell(tr, f.entry.retire_date);
    const rep = cell(tr, f.entry.replacement);
    if (f.entry.notes) {
      const n = document.createElement("div");
      n.className = "muted";
      n.textContent = f.entry.notes;
      rep.append(n);
    }
    const src = cell(tr, "");
    const a = document.createElement("a");
    a.href = f.entry.source_url;
    a.rel = "noopener noreferrer";
    a.target = "_blank";
    a.textContent = new URL(f.entry.source_url).hostname;
    src.append(a);
    const chk = document.createElement("div");
    chk.className = "muted";
    chk.textContent = `checked ${f.entry.last_checked}`;
    src.append(chk);
    rows.append(tr);
  }
}

function run(): void {
  const text = input.value;
  render(text.trim() ? scanner.scan(text, { now: now() }) : [], !!text.trim());
}

let t: ReturnType<typeof setTimeout> | undefined;
input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(run, 250); });
asof.addEventListener("change", run);
$("scan").addEventListener("click", run);
$("sample").addEventListener("click", () => { input.value = SAMPLE; run(); });
$("clear").addEventListener("click", () => { input.value = ""; run(); });
