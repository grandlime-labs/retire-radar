/**
 * Plugin seam for scanner checks.
 *
 * A check takes the pasted text (or file contents) and returns findings. Checks must be pure:
 * no network, no storage, no globals; anything time-dependent reads `ctx.now`.
 * See src/checks/README.md.
 */
export type CheckSeverity = "retired" | "retiring" | "info";

export interface CheckInput {
  text: string;
  /** Optional file name or path, so a check can decide whether it applies (e.g. only `deno.json`). */
  file?: string;
}

export interface CheckContext {
  now: Date;
}

export interface CheckFinding {
  /** Id of the check that produced this finding. */
  check: string;
  severity: CheckSeverity;
  title: string;
  detail?: string;
  /** Effective date (ISO) when relevant. */
  date?: string;
  replacement?: string;
  /** Official page backing the finding. Required for anything date-based. */
  source_url?: string;
  line?: number;
  column?: number;
  match?: string;
  file?: string;
}

export interface Check {
  id: string;
  title: string;
  description: string;
  run(input: CheckInput, ctx: CheckContext): CheckFinding[];
}
