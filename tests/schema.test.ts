import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { validateData, type DeprecationData } from "../src/scanner/index";
import { ROOT } from "./helpers";

const raw = readFileSync(join(ROOT, "data", "deprecations.json"), "utf8");
const data = JSON.parse(raw) as DeprecationData;
const schema = JSON.parse(readFileSync(join(ROOT, "data", "deprecations.schema.json"), "utf8"));

const OFFICIAL_HOSTS = ["developers.openai.com", "platform.claude.com", "ai.google.dev"];

describe("data/deprecations.json schema", () => {
  it("is valid according to validateData", () => {
    expect(validateData(data)).toEqual([]);
  });

  it("has top-level schema and data versions", () => {
    expect(data.schema_version).toBe(1);
    expect(data.data_version).toMatch(/^\d{4}\.\d{2}\.\d{2}$/);
    expect(data.data_date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("has every required field on every entry, and no unknown fields", () => {
    const required: string[] = schema.properties.entries.items.required;
    const allowed = Object.keys(schema.properties.entries.items.properties);
    for (const e of data.entries) {
      for (const k of required) expect(e, `${e.id}.${k}`).toHaveProperty(k);
      for (const k of Object.keys(e)) expect(allowed, `${e.id} has unknown field ${k}`).toContain(k);
    }
  });

  it("has unique ids", () => {
    const ids = data.entries.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("cites an https official provider page on every entry", () => {
    for (const e of data.entries) {
      const u = new URL(e.source_url);
      expect(u.protocol, e.id).toBe("https:");
      expect(OFFICIAL_HOSTS, e.id).toContain(u.hostname);
    }
  });

  it("uses valid ISO dates and last_checked not after data_date", () => {
    for (const e of data.entries) {
      expect(e.retire_date, e.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(new Date(e.retire_date + "T00:00:00Z").toISOString().slice(0, 10), e.id).toBe(e.retire_date);
      expect(e.last_checked <= data.data_date, e.id).toBe(true);
    }
  });

  it("compiles every pattern and each literal matches its own item", () => {
    for (const e of data.entries) {
      if ((e.pattern_type ?? "literal") === "regex") expect(() => new RegExp(e.pattern, "g"), e.id).not.toThrow();
      else expect(e.pattern, e.id).toBe(e.item);
    }
  });

  it("rejects bad data", () => {
    const bad = {
      schema_version: 1, data_version: "x", data_date: "2026-13-01",
      entries: [
        { id: "a:x", provider: "a", item: "x", kind: "model", pattern: "x", retire_date: "2026-02-30", replacement: "y", source_url: "http://example.com", last_checked: "2026-01-01" },
        { id: "a:x", provider: "a", item: "x", kind: "thing", pattern_type: "regex", pattern: "(", retire_date: "2026-01-01", replacement: "y", source_url: "https://example.com", last_checked: "2026-01-01" },
        { id: "a:y", provider: "a", item: "y", kind: "model", pattern_type: "regex", pattern: "y*", retire_date: "2026-01-01", replacement: "", source_url: "https://example.com", last_checked: "2026-01-01" },
      ],
    };
    const errs = validateData(bad).join("\n");
    for (const m of ["data_date", "retire_date must be an ISO date", "source_url must be https", "duplicate id", "kind must be", "invalid regex", "empty string", "replacement must be"]) expect(errs).toContain(m);
  });
});

describe("seeded OpenAI items requested for verification", () => {
  const byId = new Map(data.entries.map((e) => [e.id, e]));
  it.each([
    ["openai:gpt-5", "2026-12-11"],
    ["openai:o3", "2026-12-11"],
    ["openai:gpt-4o-2024-08-06", "2027-01-14"],
    ["openai:gpt-4.1-2025-04-14", "2027-01-14"],
  ])("%s retires %s", (id, date) => {
    expect(byId.get(id)?.retire_date).toBe(date);
  });
});
