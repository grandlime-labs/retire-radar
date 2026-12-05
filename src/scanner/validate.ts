import type { DeprecationData } from "./types";
import { patternSource } from "./scan";

export const SUPPORTED_SCHEMA_VERSION = 1;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const KINDS = ["model", "endpoint", "feature"];
const REQUIRED = ["id", "provider", "item", "kind", "pattern", "retire_date", "replacement", "source_url", "last_checked"] as const;

export function isIsoDate(s: unknown): boolean {
  if (typeof s !== "string" || !ISO.test(s)) return false;
  const d = new Date(s + "T00:00:00Z");
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
}

/** Returns a list of problems; empty means the dataset is valid. No dependencies so it runs in the browser too. */
export function validateData(doc: unknown): string[] {
  const errs: string[] = [];
  if (!doc || typeof doc !== "object") return ["document is not an object"];
  const d = doc as Partial<DeprecationData>;
  if (d.schema_version !== SUPPORTED_SCHEMA_VERSION) errs.push(`schema_version must be ${SUPPORTED_SCHEMA_VERSION}`);
  if (typeof d.data_version !== "string" || !d.data_version) errs.push("data_version must be a non-empty string");
  if (!isIsoDate(d.data_date)) errs.push("data_date must be an ISO date (YYYY-MM-DD)");
  if (!Array.isArray(d.entries) || !d.entries.length) return [...errs, "entries must be a non-empty array"];
  const seen = new Set<string>();
  d.entries.forEach((e, i) => {
    const at = `entries[${i}]${e && typeof e.id === "string" ? ` (${e.id})` : ""}`;
    if (!e || typeof e !== "object") { errs.push(`${at}: not an object`); return; }
    for (const k of REQUIRED) {
      if (typeof (e as unknown as Record<string, unknown>)[k] !== "string" || !(e as unknown as Record<string, string>)[k].trim()) errs.push(`${at}: ${k} must be a non-empty string`);
    }
    if (typeof e.id === "string") {
      if (seen.has(e.id)) errs.push(`${at}: duplicate id`);
      seen.add(e.id);
      if (typeof e.provider === "string" && !e.id.startsWith(e.provider + ":")) errs.push(`${at}: id must start with "<provider>:"`);
    }
    if (!KINDS.includes(e.kind)) errs.push(`${at}: kind must be one of ${KINDS.join(", ")}`);
    if (e.pattern_type !== undefined && e.pattern_type !== "literal" && e.pattern_type !== "regex") errs.push(`${at}: pattern_type must be literal or regex`);
    if (!isIsoDate(e.retire_date)) errs.push(`${at}: retire_date must be an ISO date`);
    if (!isIsoDate(e.last_checked)) errs.push(`${at}: last_checked must be an ISO date`);
    try {
      const u = new URL(e.source_url);
      if (u.protocol !== "https:") errs.push(`${at}: source_url must be https`);
    } catch { errs.push(`${at}: source_url is not a URL`); }
    if (typeof e.pattern === "string" && e.pattern) {
      try {
        const re = new RegExp(patternSource(e), "g");
        if (re.test("")) errs.push(`${at}: pattern matches the empty string`);
      } catch (err) { errs.push(`${at}: invalid regex: ${(err as Error).message}`); }
    }
  });
  return errs;
}
