# Changelog

All notable changes to this project are documented in this file. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased] — 0.2.0 (branch `scanner-refactor`)

### Added

- Browser-side AI deprecation scanner (`index.html`): paste code or config to find retired or retiring model ids, API endpoints and platform features, with the provider's date, status as of today (or a chosen date), suggested replacement and official source link. Runs offline under `connect-src 'none'`.
- `data/deprecations.json` (schema version 1, data version 2026.12.05) and `data/deprecations.schema.json`, seeded from the official OpenAI, Anthropic and Google Gemini API deprecation pages read on 2026-12-05.
- `src/scanner` module (`scan`, `createScanner`, `summarize`, `validateData`) with an injectable clock.
- `openai-exit-kit scan <path...|->` CLI command with `--json`, `--today` and `--no-fail`.
- `src/checks` plugin interface for further checks.
- Scanner and data-schema tests.

### Changed

- Rebranded the project to **retire-radar**, with the tagline "Paste your code and see which AI models, endpoints and features are retired or retiring, with the provider's date, replacement and source." The GitHub repository was renamed to `grandlime-labs/retire-radar` (the old repo URL redirects) and the Pages site is now https://grandlime-labs.github.io/retire-radar/. The npm package has not been republished under the new version yet; `openai-exit-kit` remains a CLI alias and the registry name.
- The legacy converter shutdown table is now built from the OpenAI model entries in `data/deprecations.json` (replacements such as `gpt-6.2-sol` for the GPT-5 / o3 family and `gpt-6-luna` for the dated GPT-4o / GPT-4.1 snapshots).
- Removed the committed `preview/` web build. Pages still deploys from `main` only via `.github/workflows/pages.yml`.

- The converters moved to `src/legacy/converters` and the converter page is labeled legacy. Behaviour is otherwise unchanged.

## [0.1.1] — 2026-11-10

### Changed

- First public npm release of the `openai-exit-kit` CLI (`npx openai-exit-kit`). The package is free, unscoped, and MIT-licensed. The published tarball contains only the bundled CLI, README, and LICENSE.

## [0.1.0] — 2026-11-10

Initial public release. Free, MIT-licensed, no paid tier.

### Added

- Convert an OpenAI Evals export into one promptfoo project per eval (`promptfooconfig.yaml`, `tests.yaml`, prompts, Python graders, `baseline.json`, `MIGRATION_REPORT.md`).
- Grader mappings for `string_check`, `text_similarity`, `label_model`, `score_model`, `python`, and `multi`, each labeled exact, approximate, or manual. Unrecognized graders become failing placeholders.
- Convert stored prompt objects (`v1/prompts`, including versions and variables) and plain `{{var}}` text files into TypeScript and Python functions.
- Read-only CLI exporter (`openai-exit-kit export`) that only makes GET requests for evals, runs, output items, and dataset files.
- Static web converter that runs entirely in the browser (Content-Security-Policy `connect-src 'none'`). Files are never uploaded.
- Static landing page with a “Try it” link, GitHub-native notify instructions (Watch releases / Discussions), and a clearly disabled placeholder for an optional email form.
- Snapshot of OpenAI model shutdowns in `src/core/deprecations.ts`, read from the deprecations page on 2026-11-10. Product shutdown dates for Evals, Agent Builder, and `v1/prompts` remain 2026-11-30 (evals read-only since 2026-10-31).
- Test suite, `promptfoo validate` plus offline `promptfoo eval` against a local mock OpenAI server, CI, and a manual GitHub Pages workflow.
