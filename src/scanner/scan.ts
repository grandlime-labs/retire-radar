import type { DeprecationData, DeprecationEntry, Finding, Status } from "./types";

const WORD = /[A-Za-z0-9_]/;
const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\/-]/g, "\\$&");

/**
 * Regex source for an entry. Literal ids are matched as whole tokens: they may not be preceded by
 * [A-Za-z0-9_-] or followed by [A-Za-z0-9_-] or ".<alnum>", so `gpt-4` does not match `gpt-4o`,
 * `gpt-4.1` or `gpt-4-turbo`, but does match `"gpt-4"`, `openai/gpt-4` and `model=gpt-4.`.
 */
export function patternSource(entry: Pick<DeprecationEntry, "pattern" | "pattern_type">): string {
  if (entry.pattern_type === "regex") return entry.pattern;
  const p = entry.pattern;
  const left = WORD.test(p[0] ?? "") ? "(?<![A-Za-z0-9_-])" : "";
  const right = WORD.test(p[p.length - 1] ?? "") ? "(?![A-Za-z0-9_-]|\\.[A-Za-z0-9])" : "";
  return left + escapeRegex(p) + right;
}

export function compileEntry(entry: DeprecationEntry): RegExp {
  return new RegExp(patternSource(entry), "g");
}

/** UTC calendar date of `now` as YYYY-MM-DD. */
export function isoDay(now: Date): string {
  return now.toISOString().slice(0, 10);
}

/** "retired" on or after the retire date, "retiring" before it. Dates compare as UTC calendar days. */
export function statusOn(retireDate: string, today: string): Status {
  return today >= retireDate ? "retired" : "retiring";
}

export function daysBetween(fromIso: string, toIso: string): number {
  return Math.round((Date.parse(toIso + "T00:00:00Z") - Date.parse(fromIso + "T00:00:00Z")) / 86_400_000);
}

export interface ScanOptions {
  /** Clock used for retired vs retiring. Injectable for tests and "as of" scans. Defaults to new Date(). */
  now?: Date;
  /** Label attached to every finding (e.g. a file path). */
  file?: string;
  /** Only report these providers. */
  providers?: string[];
}

export interface Scanner {
  data: DeprecationData;
  scan(text: string, options?: ScanOptions): Finding[];
}

/** Compile the dataset once; reuse the scanner for many inputs. */
export function createScanner(data: DeprecationData): Scanner {
  const compiled = data.entries.map((entry) => ({ entry, re: compileEntry(entry) }));
  return {
    data,
    scan(text, options = {}) {
      const today = isoDay(options.now ?? new Date());
      const lineStarts = [0];
      for (let i = 0; i < text.length; i++) if (text[i] === "\n") lineStarts.push(i + 1);
      const lineOf = (idx: number) => {
        let lo = 0, hi = lineStarts.length - 1;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (lineStarts[mid] <= idx) lo = mid; else hi = mid - 1;
        }
        return lo;
      };
      const out: Finding[] = [];
      for (const { entry, re } of compiled) {
        if (options.providers && !options.providers.includes(entry.provider)) continue;
        re.lastIndex = 0;
        for (const m of text.matchAll(re)) {
          if (!m[0]) continue;
          const index = m.index ?? 0;
          const ln = lineOf(index);
          const start = lineStarts[ln];
          const end = text.indexOf("\n", start);
          const excerpt = text.slice(start, end === -1 ? undefined : end).replace(/\r$/, "").trim().slice(0, 200);
          out.push({
            entry,
            status: statusOn(entry.retire_date, today),
            days_until: daysBetween(today, entry.retire_date),
            match: m[0],
            index,
            line: ln + 1,
            column: index - start + 1,
            excerpt,
            ...(options.file ? { file: options.file } : {}),
          });
        }
      }
      return out.sort((a, b) => a.index - b.index || a.entry.id.localeCompare(b.entry.id));
    },
  };
}

export interface ScanSummary {
  total: number;
  retired: number;
  retiring: number;
  /** Unique entries hit, soonest retire date first. */
  items: { entry: DeprecationEntry; status: Status; days_until: number; count: number }[];
}

export function summarize(findings: Finding[]): ScanSummary {
  const by = new Map<string, ScanSummary["items"][number]>();
  for (const f of findings) {
    const cur = by.get(f.entry.id);
    if (cur) cur.count++;
    else by.set(f.entry.id, { entry: f.entry, status: f.status, days_until: f.days_until, count: 1 });
  }
  const items = [...by.values()].sort((a, b) => a.entry.retire_date.localeCompare(b.entry.retire_date) || a.entry.id.localeCompare(b.entry.id));
  return {
    total: findings.length,
    retired: findings.filter((f) => f.status === "retired").length,
    retiring: findings.filter((f) => f.status === "retiring").length,
    items,
  };
}
