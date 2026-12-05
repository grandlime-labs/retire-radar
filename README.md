<p align="center"><img src="assets/logo.png" alt="Grand Lime Labs" width="120"></p>

# retire-radar

Paste your code and see which AI models, endpoints and features are retired or retiring, with the provider's date, replacement and source.

- **Browser scanner.** A static page. The scan runs in your browser against a bundled data file; the page's Content-Security-Policy (`connect-src 'none'`) blocks all network requests, so pasted text cannot leave the page.
- **CLI.** `retire-radar scan <path...>` (also installed as `openai-exit-kit`) scans files or folders (or stdin) and exits non-zero when it finds something, so it can run in CI.
- **JS module.** `src/scanner` exports `scan()`, `createScanner()` and `validateData()`. No I/O, no dependencies.
- **Cited data.** One versioned file, [`data/deprecations.json`](data/deprecations.json), seeded only from official provider deprecation pages. Every entry carries its `source_url` and `last_checked` date.
- **Legacy converters.** The original OpenAI Evals → promptfoo and stored-prompt → code converters still work (see [Legacy converters](#legacy-openai-evals-and-prompt-object-converters)).

This project is **free and open source** (MIT). There is no paid tier and the tool does not take payment. It is not affiliated with OpenAI, Anthropic or Google.

More free dev tools are coming from GrandLime Labs. Follow [@GrandLimeLabs on X](https://x.com/GrandLimeLabs).

## Using the scanner

### In the browser

Open the scanner page (`index.html` from `npm run build:web`, or `npm run dev` locally), paste text, and read the table. Use **As of** to see the status on another date.

### CLI

Requires Node 20+. From a clone:

```bash
npm install
npm run build:cli
node dist/cli/index.js scan src/ config/ --today 2026-12-05
cat app.py | node dist/cli/index.js scan -
node dist/cli/index.js scan . --json --no-fail > deprecations-report.json
```

Example output:

```
src/app.ts:12:34  gpt-5  [openai model] retiring 2026-12-11 (in 6 days)  ->  gpt-6.2-sol
    source: https://developers.openai.com/api/docs/deprecations
1 file(s) scanned with deprecations data 2026.12.05: 1 finding(s), 0 retired, 1 retiring.
```

`scan` skips dot-folders, `node_modules`, `dist`, `build`, `out`, `coverage`, `target`, `vendor`, binary files and files over 2 MB. It exits 1 if anything is flagged (use `--no-fail` to always exit 0). `--today YYYY-MM-DD` sets the date used for retired vs retiring.

The npm package on the registry is still [`openai-exit-kit`](https://www.npmjs.com/package/openai-exit-kit) 0.1.1 (converter-only). `scan` and the `retire-radar` command are available from source for now. Nothing has been published under the new name.

### JS module

```ts
import { scan, summarize } from "./src/scanner";

const findings = scan(text, { now: new Date() });
// [{ match: "gpt-5", status: "retiring", days_until: 6, line: 3, column: 12,
//    entry: { id: "openai:gpt-5", retire_date: "2026-12-11", replacement: "gpt-6.2-sol", source_url: "https://..." } }]
summarize(findings); // { total, retired, retiring, items: [...] }
```

`createScanner(data)` takes any dataset with the same schema; `validateData(doc)` returns a list of problems (empty when valid).

## How matching works

- **Literal ids** (most entries) are matched as whole, case-sensitive tokens. An id may not be preceded by a letter, digit, `_` or `-`, or followed by one of those or by `.` plus a letter or digit. So `gpt-5` matches `"gpt-5"`, `model: gpt-5`, `openai/gpt-5` and `ft:gpt-5:...`, but not `gpt-5-mini`, `gpt-5.1`, `mygpt-5` or `GPT-5`.
- **Regex patterns** are used for endpoints and features (for example `/v1/assistants`, `client.evals.`, `pmpt_...` prompt ids, `OpenAI-Beta: assistants=v2`).
- **Status** is `retired` on or after `retire_date` and `retiring` before it, comparing UTC calendar days.
- **Aliases.** Undated aliases are only flagged when the provider's page lists them (for example OpenAI lists `gpt-5` and `o3`; Anthropic's page says the `claude-sonnet-4-5` and `claude-opus-4-5` aliases are included). OpenAI's page lists only the dated GPT-4o and GPT-4.1 snapshots for Jan 14, 2027, so the bare `gpt-4o` and `gpt-4.1` aliases are not flagged.
- **Platforms.** Dates are the provider's own API dates. Cloud resellers (Amazon Bedrock, Vertex AI, Azure) can use different ids and dates and are not covered.
- **Google** lists the earliest possible shutdown date for Gemini API models; the entry notes say so.

## The data file

`data/deprecations.json` has a top-level `schema_version` (format of the file), `data_version` and `data_date` (when the sources were read), and an `entries` array. Each entry:

| field | meaning |
| --- | --- |
| `id` | unique, `<provider>:<item>` |
| `provider` | `openai`, `anthropic`, `google`, ... |
| `item` | model id, endpoint or feature name |
| `kind` | `model`, `endpoint` or `feature` |
| `pattern_type` | `literal` (default) or `regex` |
| `pattern` | the literal id, or a JavaScript regex source |
| `retire_date` | ISO date the provider gives for shutdown / retirement |
| `replacement` | the provider's recommended replacement, as stated |
| `source_url` | the official page the entry was read from (https) |
| `last_checked` | ISO date that page was read |
| `notes` | optional caveats from the source |

The JSON Schema is in [`data/deprecations.schema.json`](data/deprecations.schema.json), and `tests/schema.test.ts` enforces it (required fields, ISO dates, https official source URLs, compiling regexes, unique ids).

Sources used for data version `2026.12.05` (all read Dec 5, 2026):

- OpenAI: https://developers.openai.com/api/docs/deprecations (`platform.openai.com/docs/deprecations` redirects here)
- Anthropic: https://platform.claude.com/docs/en/about-claude/model-deprecations (`docs.anthropic.com/...` redirects here)
- Google Gemini API: https://ai.google.dev/gemini-api/docs/deprecations (currently redirects to `aistudio.google.com/docs/deprecations`)

To update: re-read the official page, edit the entries, set `last_checked` on changed entries and bump `data_version` / `data_date`. Do not add entries from blogs, news or memory; cite the provider's own page.

## Checks (extension point)

The scanner is one **check** behind a small plugin interface in [`src/checks`](src/checks/README.md). Further checks (for example platform checks for Val Town and Deno Deploy) are planned to plug in there as separate modules with their own cited data. None are included yet.

## Legacy: OpenAI Evals and prompt-object converters

These were the original purpose of this repo. OpenAI shut down the Evals API and dashboard and `/v1/prompts` / reusable prompt objects on Nov 30, 2026 ([OpenAI deprecations page](https://developers.openai.com/api/docs/deprecations)). The converters still work on exports you already downloaded. The code lives in `src/legacy/converters`; the web page is `convert.html`. The `export` command needs the Evals API and will not work after the shutdown.

- **Evals export → promptfoo.** For each eval you get a `promptfooconfig.yaml`, a `tests.yaml` with your dataset, a prompt file, any Python graders, a `baseline.json` of your old OpenAI results, and a `MIGRATION_REPORT.md`.
- **Prompt objects → code.** Stored prompts (`v1/prompts`, with versions and variables) become plain TypeScript and Python functions you can keep in git.

### What the converters do not do

- It does not call any model and does not compute scores. `convert` and `prompts` never touch the network.
- It does not migrate **Agent Builder** workflows. Export those from the Agent Builder UI (Code, then the Agents SDK).
- It does not reproduce OpenAI's numbers. Approximate graders (see below) will score differently; the baseline is there to compare against, not to match.
- Images, files and audio parts in prompts are dropped (text only). The report says when that happened.

### Quick start

Requires Node 20+. From a clone of this repo, the command is `retire-radar` (or `openai-exit-kit`, the same binary). The registry package is still the older [`openai-exit-kit`](https://www.npmjs.com/package/openai-exit-kit) 0.1.1 converter-only CLI:

```bash
# 1. Export from OpenAI (read-only). Use a key for the project that owns the evals.
OPENAI_API_KEY=sk-... node dist/cli/index.js export --out evals-export

# 2. Convert to promptfoo projects (+ prompt objects if they are in the folder)
node dist/cli/index.js convert evals-export --out promptfoo-out

# 3. Validate without any API key, then run a real eval when you are ready.
#    promptfoo will call your model provider; that provider bills you. This tool does not.
npx promptfoo validate config -c promptfoo-out/promptfoo/<eval-folder>/promptfooconfig.yaml
OPENAI_API_KEY=sk-... npx promptfoo eval -c promptfoo-out/promptfoo/<eval-folder>/promptfooconfig.yaml --no-cache
```

To work from a clone of this repo instead:

```bash
npm install
npm run build          # web app -> dist/web, CLI -> dist/cli/index.js
node dist/cli/index.js convert evals-export --out promptfoo-out
```

Try it on the bundled synthetic fixtures with no key at all (from a clone):

```bash
npm run sample         # writes out/sample and out/sample-prompts
npm run verify:promptfoo
```

#### CLI reference

```
retire-radar export  --out <dir> [--max-output-items N]
retire-radar convert <path...> --out <dir> [--replace-deprecated] [--provider-prefix openai]
retire-radar prompts <path...> --out <dir>
retire-radar models
```

`export` reads `OPENAI_API_KEY` (required) and optionally `OPENAI_PROJECT`, `OPENAI_ORG` and `OPENAI_BASE_URL`. It retries 429/5xx responses with backoff. The key is only sent to the base URL. If you want to inspect what it does, read `src/legacy/converters/exporter.ts`: it is about 100 lines and only calls `GET /evals`, `/evals/{id}`, `/evals/{id}/runs`, `/evals/{id}/runs/{run}/output_items` and `/files/{id}/content`.

#### Input layout

`convert` accepts folders or files and works out what each file is from its contents, so the layout does not have to match. The exporter writes:

```
evals-export/
  index.json
  <eval_id>/eval.json
  <eval_id>/runs.json
  <eval_id>/runs/<run_id>.output_items.jsonl
  <eval_id>/datasets/<file_id>.jsonl         (file-backed run datasets)
  <eval_id>/datasets/<run_id>.from_output_items.jsonl
```

Test data is recovered in this order: inline `file_content` on the run, the dataset file, then the `datasource_item` of each output item (this is all you get for runs that sampled stored completions or logs, and the report warns about it).

#### Prompt objects

Accepted shapes (anything with `messages`, `input`, `instructions`, or `template`/`text`, optionally under `versions[]`):

```jsonc
{ "id": "pmpt_...", "name": "support-reply", "latest_version": "3",
  "versions": [ { "version": "1", "instructions": "Hi {{name}}", "variables": ["name"] },
                { "version": "2", "messages": [{ "role": "developer", "content": "..." }] } ] }
```

`variables` may be a list or an object of examples. `{{ var }}` becomes a function argument (`{{ plan.tier }}` becomes `planTier` / `plan_tier`). `developer` messages are written as `system`. Plain `.txt`/`.md` files with `{{var}}` placeholders work too. Output for each prompt: `ts/<name>.ts`, `py/<name>.py`, plus `prompts-manifest.json` and `MIGRATION_PROMPTS.md`. The tests check that the TypeScript passes `tsc --strict`, that it runs, and that the Python produces identical messages.

### How graders are mapped

| OpenAI grader | promptfoo | Fidelity |
| --- | --- | --- |
| `string_check` eq / ne / like / ilike | `equals` / `not-equals` / `contains` / `icontains` (inline `javascript` when operands are swapped) | **exact** |
| `text_similarity` fuzzy_match, rouge_1/2/3/4/5, bleu, gleu, meteor, rouge_l, cosine | inline JS (fuzzy_match, rouge_2 to rouge_5), native `rouge-n` (rouge_1), `bleu`, `gleu`, `meteor`, `rouge-l`, `similar` (cosine) | **approximate** |
| `label_model` | `llm-rubric` with your messages as `rubricPrompt`, and the judge model as `provider` | **approximate** |
| `score_model` | `llm-rubric`, range and threshold normalized to 0-1 | **approximate** |
| `python` | `python` assertion; your `grade(sample, item)` is kept verbatim with a generated `get_assert` adapter | **approximate** (different sandbox and libraries) |
| `multi` | `assert-set` with weights when `calculate_output` is a linear formula | exact or approximate depending on the sub-graders; otherwise **manual** |
| anything else | a deliberately failing placeholder | **manual** |

Manual graders fail on purpose so a result can never look green because a grader was not migrated. Every mapping and caveat is repeated in the generated `MIGRATION_REPORT.md`.

Model ids that are being shut down are flagged in the converter reports from the OpenAI model entries in [`data/deprecations.json`](data/deprecations.json), via `src/legacy/converters/deprecations.ts`. `--replace-deprecated` swaps in the provider's suggested replacement (for example `gpt-6.2-sol` for `gpt-5`/`o3`, and `gpt-6-luna` for the dated GPT-4o and GPT-4.1 snapshots).

### Verification that runs without a paid API

`npm run verify:promptfoo` (also run in CI):

1. converts the fixtures with the built CLI,
2. runs `promptfoo validate config` on every generated config,
3. runs `promptfoo eval` against a **local mock OpenAI server** (`scripts/mock-openai.mjs`, bound to 127.0.0.1) so providers, assertions, embeddings and judges all execute offline. Pass `--no-eval` to skip step 3.

Python graders that import third-party packages (the sample uses `rapidfuzz`) need them installed (`pip install rapidfuzz`), otherwise that assertion reports an import error.

### Fixtures

Everything in `fixtures/` is **synthetic**, shaped after the examples in OpenAI's Evals API reference. There is no real customer data. Regenerate with `npm run fixtures`. They cover all six grader types, `custom` and `stored_completions` data source configs, `completions` / `responses` / `jsonl` runs, `file_content` / `file_id` / `stored_completions` sources, and a shut-down judge model.

## Development

```bash
npm run dev            # Vite dev server for the web app (scanner + legacy converter)
npm test               # vitest: scanner, data schema, legacy converters, CLI end to end
npm run typecheck
npm run build          # dist/web and dist/cli
```

Layout: `data` (deprecations.json + schema), `src/scanner` (scan logic), `src/checks` (plugin seam), `src/legacy/converters` (parse, graders, convert, prompts, exporter, legacy deprecations table), `src/cli`, `web` (`index.html` scanner, `convert.html` legacy converter), `fixtures`, `scripts`, `tests`.

## Deploy the web app (static)

`npm run build:web` writes `dist/web`: the **scanner** at `index.html` and the legacy **converter** at `convert.html`. Asset paths are relative, so it works under a sub-path. Both pages are built with a Content-Security-Policy of `connect-src 'none'` and `form-action 'none'`. Never loosen it.

GitHub Pages is deployed from `main` only, by `.github/workflows/pages.yml` (`npm run build:web`, output `dist/web`, base path set by `actions/configure-pages`). This branch does not change Pages settings or deploy the live site. For Cloudflare Pages: build command `npm run build:web`, output directory `dist/web`, `NODE_VERSION=22`.

## Contributing and security

See `CONTRIBUTING.md` and `SECURITY.md`. Changes are listed in `CHANGELOG.md`.

## License

MIT. See `LICENSE`.
