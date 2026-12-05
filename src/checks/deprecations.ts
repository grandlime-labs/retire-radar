import { createScanner, DATA, type DeprecationData } from "../scanner/index";
import type { Check } from "./types";

/** The built-in check: provider model / endpoint / feature deprecations from data/deprecations.json. */
export function deprecationsCheck(data: DeprecationData = DATA): Check {
  const scanner = createScanner(data);
  return {
    id: "deprecations",
    title: "Provider deprecations",
    description: `Retired or retiring model ids, endpoints and features (data ${data.data_version}).`,
    run(input, ctx) {
      return scanner.scan(input.text, { now: ctx.now, file: input.file }).map((f) => ({
        check: "deprecations",
        severity: f.status,
        title: `${f.entry.provider}: ${f.entry.item}`,
        detail: f.entry.notes,
        date: f.entry.retire_date,
        replacement: f.entry.replacement,
        source_url: f.entry.source_url,
        line: f.line,
        column: f.column,
        match: f.match,
        file: f.file,
      }));
    },
  };
}
