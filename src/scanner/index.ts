/**
 * Deprecation scanner: pure functions, no I/O, no network. Works in the browser and in Node.
 *
 *   import { scan } from "./src/scanner";
 *   const findings = scan(sourceText, { now: new Date("2026-12-05") });
 */
import bundled from "../../data/deprecations.json";
import { createScanner, type ScanOptions } from "./scan";
import type { DeprecationData, Finding } from "./types";

export * from "./types";
export { createScanner, compileEntry, patternSource, statusOn, isoDay, daysBetween, summarize } from "./scan";
export type { ScanOptions, Scanner, ScanSummary } from "./scan";
export { validateData, isIsoDate, SUPPORTED_SCHEMA_VERSION } from "./validate";

/** The dataset bundled with this build (data/deprecations.json). */
export const DATA = bundled as DeprecationData;

let defaultScanner: ReturnType<typeof createScanner> | undefined;

/** Scan text against the bundled dataset. */
export function scan(text: string, options?: ScanOptions): Finding[] {
  defaultScanner ??= createScanner(DATA);
  return defaultScanner.scan(text, options);
}
