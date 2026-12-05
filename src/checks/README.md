# Checks (plugin seam)

The scanner runs a list of **checks**. Each check is a small module that implements the `Check`
interface in [`types.ts`](./types.ts):

```ts
export interface Check {
  id: string;            // stable, kebab-case, e.g. "deprecations"
  title: string;
  description: string;
  run(input: CheckInput, ctx: CheckContext): CheckFinding[];
}
```

Rules for a check:

- **Pure and offline.** No `fetch`, no storage, no globals. The web page runs under a
  Content-Security-Policy with `connect-src 'none'`, so a network call would fail anyway.
- **Time comes from `ctx.now`.** Never call `new Date()` inside a check; tests inject the clock.
- **Cite dates.** Any finding with a date sets `source_url` to the official page it came from.
- **Data lives in JSON.** Put dated facts in a versioned JSON file next to the check (like
  `data/deprecations.json`) with a schema test, not in code.

## Built-in checks

| id | module | data |
| --- | --- | --- |
| `deprecations` | [`deprecations.ts`](./deprecations.ts) | [`data/deprecations.json`](../../data/deprecations.json) |

## Adding a check

1. Create `src/checks/<id>.ts` exporting a factory that returns a `Check`.
2. Add it to `DEFAULT_CHECKS` in [`index.ts`](./index.ts) (or let callers opt in by passing
   their own list to `runChecks`).
3. Add `tests/<id>.test.ts` with matches, near-miss strings that must not match, and
   date-dependent cases using an injected `now`.

## Reserved: Exit Ramp platform checks (not implemented)

The Exit Ramp checks (Val Town and Deno Deploy) are planned to plug in here as their own
modules, for example `src/checks/exit-ramp/val-town.ts` and `src/checks/exit-ramp/deno-deploy.ts`,
each with its own cited data file. Nothing from the exit-ramp project is included in this
repository yet; this section only reserves the location and the interface they will use.
