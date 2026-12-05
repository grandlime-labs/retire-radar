import { deprecationsCheck } from "./deprecations";
import type { Check, CheckContext, CheckFinding, CheckInput } from "./types";

export type { Check, CheckContext, CheckFinding, CheckInput, CheckSeverity } from "./types";
export { deprecationsCheck } from "./deprecations";

/**
 * Checks that run by default. Future checks (for example the Exit Ramp platform checks for
 * Val Town and Deno Deploy) are added here as separate modules; see src/checks/README.md.
 */
export const DEFAULT_CHECKS: Check[] = [deprecationsCheck()];

export function runChecks(input: CheckInput, ctx: Partial<CheckContext> = {}, checks: Check[] = DEFAULT_CHECKS): CheckFinding[] {
  const full: CheckContext = { now: ctx.now ?? new Date() };
  return checks.flatMap((c) => c.run(input, full));
}
