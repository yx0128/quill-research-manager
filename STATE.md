# Project state and session accounting

This file separates the **original app implementation** from the **current
project-copy and release session**. The app code in this repository is based on
the already-complete Quill implementation at
[`yx0128/quill`](https://github.com/yx0128/quill); it was not reimplemented from
scratch in the current session. This distinction keeps build-time and token
figures honest.

## Original full-app implementation

| Field | Value |
| --- | --- |
| Project | Quill 1.0.0, local-first research paper and quote manager |
| Source repository | <https://github.com/yx0128/quill> |
| Build session | 2026-12-09 11:00:17–11:38:09 UTC |
| Wall-clock time | **37 min 52 s** |
| OpenCode | **2.4.4** |
| Provider / model | **`opencode-go` / `deepseek-v4.1-flash`** |
| Raw token total | **17,119,929** |
| Provider-reported cost | **$0.000000 USD** at snapshot |
| Tests | 31 / 31 unit and API tests; 9 / 9 browser smoke assertions |

### Original token buckets

| Bucket | Tokens |
| --- | ---: |
| Input | 232,921 |
| Output | 125,355 |
| Reasoning | 52,740 |
| Cache read | 16,706,304 |
| Cache write | 2,609 |
| **Raw total** | **17,119,929** |

The original session built the storage layer, URL/DOI extraction, citation and
export utilities, API, React workspace, tests, screenshots, release documentation,
and CI. Cache reads dominate this raw total and are not equivalent to fresh
generation or billed tokens.

## Current project-copy and release session

| Field | Value |
| --- | --- |
| Project path | `~/Projects/quill-research-manager` |
| Session ID | `ses_d97ad9193ffer8UDR2IN1p6IyQ` |
| Session started | **2026-12-12 03:36:02 UTC** (`2026-12-12 14:36:02 AEDT`) |
| Snapshot time | **2026-12-12 04:01:30 UTC** (`2026-12-12 15:01:30 AEDT`); after UI refresh and local QA |
| Wall-clock elapsed | **25 min 28 s** (session start → snapshot) |
| OpenCode | **2.5.1** |
| Provider / model | **`opencode-go` / `gpt-6-luna`** |
| Input / output / reasoning / cache read / cache write | **417 / 38,546 / 52,370 / 17,162,551 / 223,499** |
| Raw token total / provider cost | **17,477,383 / $0.000000 USD** at this snapshot |
| Combined raw tokens across original build + this session | **34,597,312** at this snapshot |
| App repository | <https://github.com/yx0128/quill-research-manager> |
| Skill backup | <https://github.com/yx0128/quill-skill> |
| Release | [v1.0.0](https://github.com/yx0128/quill-research-manager/releases/tag/v1.0.0) |
| Live demo | <https://yx0128.github.io/quill-research-manager/> |

This session created a separate project folder and GitHub repository from the
existing tested implementation, updated repository and Pages paths, refreshed
reproduction notes, and published the v1.0.0 release. It then redesigned the
workspace with an evergreen navigation rail, mint-and-ink palette, editorial
library hero, overview metrics, and updated Papers/Quotes/Matrix/detail screens.
Screenshots and the design-system docs were refreshed, and the reusable skill was
updated to match. Reusing the matching implementation avoided rebuilding the same
app and reduced unnecessary work.

### Current session token accounting

Raw total is the sum of input, output, reasoning, cache-read, and cache-write
tokens. The combined figure adds this project/release/UI session to the earlier
full-app implementation session; it is not fresh-generation tokens because it
includes cache reads.

| Bucket | Tokens |
| --- | ---: |
| Input | 417 |
| Output | 38,546 |
| Reasoning | 52,370 |
| Cache read | 17,162,551 |
| Cache write | 223,499 |
| **Raw total** | **17,477,383** |
| Provider-reported cost | $0.000000 USD at this snapshot |
| Combined raw total (original + current session) | 34,597,312 |

### Verification in this project copy

- `npm run typecheck` — clean.
- `npm test` — 31 / 31 passing.
- `npm run build` — production build succeeded (270.61 KB JS, 43.10 KB CSS).
- `QUILL_URL=http://127.0.0.1:4322 node scripts/smoke.mjs` — 9 / 9 passing.
- `npm run build:pages` — static build succeeded (290.73 KB JS) with this repo's
  base path.
- `QUILL_URL=http://127.0.0.1:4175/quill-research-manager/ node scripts/smoke.mjs`
  — 10 / 10 passing.
- Updated the papers, quotes, matrix, detail, dark-mode, Pages-demo, and 1280×720
  screenshots.

## Reproduce session metrics

On macOS with OpenCode 2.5.x, run this read-only query and substitute the session
ID shown above:

```bash
sqlite3 -readonly ~/.local/share/opencode/opencode.db "
SELECT id, title, version, model, cost,
       tokens_input, tokens_output, tokens_reasoning,
       tokens_cache_read, tokens_cache_write,
       datetime(time_created/1000,'unixepoch') AS created_utc,
       datetime(time_updated/1000,'unixepoch') AS updated_utc
FROM session_v2
WHERE id='ses_d97ad9193ffer8UDR2IN1p6IyQ';"
```

The row is updated as the session proceeds. Elapsed time is snapshot minus
creation time and includes model reasoning, tool execution, dependency
installation, tests, browser checks, and GitHub/CI time. This snapshot is after
the visual refresh and local QA, but before pushing the UI update and its follow-up
CI/Pages workflows. Cost is the
provider-reported value; zero does not establish that the work was free. Cache
reads are included in the raw total and should not be described as fresh output.

## Credits

- Original application: **OpenCode 2.4.4** with
  **`opencode-go/deepseek-v4.1-flash`**.
- Current project and release work: **OpenCode 2.5.1** with
  **`opencode-go/gpt-6-luna`**.
- Reusable build playbook: [`quill-research-manager-builder`](skill/quill-research-manager-builder/SKILL.md),
  with its public backup at <https://github.com/yx0128/quill-skill>.
