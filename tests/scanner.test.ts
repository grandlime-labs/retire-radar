import { describe, expect, it } from "vitest";
import { createScanner, DATA, daysBetween, scan, statusOn, summarize, type DeprecationData } from "../src/scanner/index";
import { DEFAULT_CHECKS, runChecks } from "../src/checks/index";

const NOW = new Date("2026-12-05T12:00:00Z");
const ids = (text: string, now = NOW) => scan(text, { now }).map((f) => f.entry.id);

describe("scanner: matches", () => {
  it("flags model ids in code with date, status, replacement and source", () => {
    const f = scan(`const r = await client.responses.create({ model: "gpt-5", input });`, { now: NOW });
    expect(f).toHaveLength(1);
    expect(f[0]).toMatchObject({ match: "gpt-5", status: "retiring", days_until: 6, line: 1, column: 51 });
    expect(f[0].entry).toMatchObject({ provider: "openai", retire_date: "2026-12-11", replacement: "gpt-6.2-sol", source_url: "https://developers.openai.com/api/docs/deprecations" });
  });

  it("finds ids in yaml, env, json, python and provider-prefixed forms", () => {
    const text = [
      "model: o3-2025-04-16",
      "OPENAI_MODEL=gpt-4o-2024-08-06",
      `{"model":"claude-opus-4-5-20251101"}`,
      "llm = ChatAnthropic(model='claude-sonnet-4-5')",
      "provider: openai/gpt-4.1-2025-04-14",
      "genai.GenerativeModel('models/gemini-2.5-pro')",
      "ft:gpt-4o-mini-2024-07-18:acme::abc123",
    ].join("\n");
    expect(ids(text)).toEqual([
      "openai:o3-2025-04-16",
      "openai:gpt-4o-2024-08-06",
      "anthropic:claude-opus-4-5-20251101",
      "anthropic:claude-sonnet-4-5",
      "openai:gpt-4.1-2025-04-14",
      "google:gemini-2.5-pro",
      "openai:gpt-4o-mini-2024-07-18",
    ]);
  });

  it("flags endpoints and features via regex patterns", () => {
    const text = [
      `await fetch("https://api.openai.com/v1/assistants", { headers: { "OpenAI-Beta": "assistants=v2" } });`,
      `client.responses.create({ prompt: { id: "pmpt_68ab12cd34ef" } })`,
      `POST /v1/audio/translations`,
      `await client.evals.create({ name })`,
    ].join("\n");
    const found = ids(text);
    expect(found).toContain("openai:assistants-api");
    expect(found).toContain("openai:prompt-objects");
    expect(found).toContain("openai:/v1/audio/translations");
    expect(found).toContain("openai:evals-api");
  });

  it("reports line and column for multi-line input", () => {
    const f = scan("a\nb\n  model: \"tts-1\"\n", { now: NOW });
    expect(f.map((x) => [x.line, x.column, x.excerpt])).toEqual([[3, 11, 'model: "tts-1"']]);
  });

  it("matches an id at a sentence end", () => {
    expect(ids("We still call gpt-5.")).toEqual(["openai:gpt-5"]);
  });
});

describe("scanner: no false positives on near-miss strings", () => {
  const nearMisses = [
    "gpt-5.1-mini-new", "gpt-5.6-sol", "gpt-6.2-sol", "gpt-5x", "mygpt-5", "gpt-55",
    "gpt-4o", "gpt-4.1", "gpt-4o-2024-08-07", "gpt-4oops",
    "o3x", "o30", "pro3", "so3", "o3_model",
    "claude-sonnet-5-5", "claude-opus-4-6", "claude-opus-4-5-preview",
    "gemini-2.5-pro-max", "gemini-4-carbon", "gemini-2.5-flash-lite",
    "tts-1-hdx", "tts-10", "whisper-10",
    "/v1/assistantsx", "/v1/prompts_cache", "pmpt_ab",
    "GPT-5", "O3",
  ];
  it.each(nearMisses)("does not flag %s", (s) => {
    expect(ids(`model = "${s}"`)).toEqual([]);
  });

  it("does not flag text with no ids at all", () => {
    expect(scan("const x = 1;\nfunction o() { return 3; }\n// version 5.1", { now: NOW })).toEqual([]);
  });
});

describe("scanner: retired vs retiring by date (injectable clock)", () => {
  it("switches on the retire date (UTC calendar day)", () => {
    const text = `"gpt-5"`;
    expect(scan(text, { now: new Date("2026-12-10T23:59:59Z") })[0]).toMatchObject({ status: "retiring", days_until: 1 });
    expect(scan(text, { now: new Date("2026-12-11T00:00:00Z") })[0]).toMatchObject({ status: "retired", days_until: 0 });
    expect(scan(text, { now: new Date("2027-01-01T00:00:00Z") })[0]).toMatchObject({ status: "retired", days_until: -21 });
  });

  it("statusOn and daysBetween", () => {
    expect(statusOn("2027-01-14", "2026-12-05")).toBe("retiring");
    expect(statusOn("2026-11-30", "2026-12-05")).toBe("retired");
    expect(daysBetween("2026-12-05", "2027-01-14")).toBe(40);
  });

  it("summarize counts retired and retiring", () => {
    const f = scan(`"gpt-5" "gpt-5" "claude-sonnet-4-5" "gpt-4o-2024-11-20"`, { now: NOW });
    const s = summarize(f);
    expect(s).toMatchObject({ total: 4, retired: 1, retiring: 3 });
    expect(s.items.map((i) => [i.entry.id, i.count])).toEqual([
      ["anthropic:claude-sonnet-4-5", 1], ["openai:gpt-5", 2], ["openai:gpt-4o-2024-11-20", 1],
    ]);
  });

  it("uses a custom dataset and provider filter", () => {
    const data: DeprecationData = { schema_version: 1, data_version: "t", data_date: "2026-01-01", entries: [
      { id: "x:old-model", provider: "x", item: "old-model", kind: "model", pattern: "old-model", retire_date: "2026-06-01", replacement: "new-model", source_url: "https://example.com", last_checked: "2026-01-01" },
    ] };
    const s = createScanner(data);
    expect(s.scan("old-model", { now: NOW })[0]).toMatchObject({ status: "retired" });
    expect(s.scan("old-model", { now: NOW, providers: ["y"] })).toEqual([]);
  });
});

describe("checks seam", () => {
  it("runs the default deprecations check through the plugin interface", () => {
    expect(DEFAULT_CHECKS.map((c) => c.id)).toEqual(["deprecations"]);
    const out = runChecks({ text: `model: "o3"`, file: "a.yaml" }, { now: NOW });
    expect(out).toEqual([expect.objectContaining({ check: "deprecations", severity: "retiring", date: "2026-12-11", file: "a.yaml", line: 1 })]);
  });

  it("bundled data is the scanner's default", () => {
    expect(DATA.entries.length).toBeGreaterThan(0);
  });
});
