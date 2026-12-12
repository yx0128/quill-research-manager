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
| Snapshot time | **2026-12-12 05:11:56 UTC** (`2026-12-12 16:11:56 AEDT`); after publish and green CI/Pages |
| Wall-clock elapsed | **1 h 35 min 54 s** (session start → snapshot) |
| OpenCode | **2.5.1** |
| Provider / model | **`opencode-go` / `gpt-6-luna`** |
| Input / output / reasoning / cache read / cache write | **783 / 91,031 / 106,904 / 57,614,498 / 410,230** |
| Raw token total / provider cost | **58,223,446 / $0.000000 USD** at this snapshot |
| Combined raw tokens across original build + this session | **75,343,375** at this snapshot |
| App repository | <https://github.com/yx0128/quill-research-manager> |
| Skill backup | <https://github.com/yx0128/quill-skill> |
| Release | [v1.0.0](https://github.com/yx0128/quill-research-manager/releases/tag/v1.0.0) |
| Live demo | <https://yx0128.github.io/quill-research-manager/> |
| Latest CI / Pages | [CI](https://github.com/yx0128/quill-research-manager/actions/runs/48934818933) · [Pages](https://github.com/yx0128/quill-research-manager/actions/runs/48934818900) |

This session created a separate project folder and GitHub repository from the
existing tested implementation, updated repository and Pages paths, refreshed
reproduction notes, and published the v1.0.0 release. It redesigned the workspace,
then added a persistent selector for three independently styled layouts—Margin
Notes, Research Lab, and Field Journal—without changing research data or its
Markdown/CSV storage. Screenshots, QA and handoff docs, and the reusable skill were
updated. Reusing the matching implementation avoided rebuilding the same app.

### Current session token accounting

Raw total is the sum of input, output, reasoning, cache-read, and cache-write
tokens. The combined figure adds this project/release/UI session to the earlier
full-app implementation session; it is not fresh-generation tokens because it
includes cache reads.

| Bucket | Tokens |
| --- | ---: |
| Input | 783 |
| Output | 91,031 |
| Reasoning | 106,904 |
| Cache read | 57,614,498 |
| Cache write | 410,230 |
| **Raw total** | **58,223,446** |
| Provider-reported cost | $0.000000 USD at this snapshot |
| Combined raw total (original + current session) | 75,343,375 |

### Verification in this project copy

- `npm run typecheck` — clean.
- `npm test` — 31 / 31 passing.
- `npm run build` — production build succeeded (272.60 KB JS, 54.43 KB CSS).
- `QUILL_URL=http://127.0.0.1:4326 node scripts/smoke.mjs` — 11 / 11 passing.
- `npm run build:pages` — static build succeeded (292.71 KB JS) with this repo's
  base path.
- `QUILL_URL=http://127.0.0.1:4176/quill-research-manager/ node scripts/smoke.mjs`
  — 12 / 12 passing.
- Updated the papers, quotes, matrix, detail, dark-mode, Pages-demo, 1280×720, and
  all three design-gallery screenshots.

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
the three-style selector was published and its CI/Pages workflows passed, but
before this final state-file commit and its follow-up workflows. Cost is the
provider-reported value; zero does not establish that the work was free. Cache
reads are included in the raw total and should not be described as fresh output.

## Credits

- Original application: **OpenCode 2.4.4** with
  **`opencode-go/deepseek-v4.1-flash`**.
- Current project and release work: **OpenCode 2.5.1** with
  **`opencode-go/gpt-6-luna`**.
- Reusable build playbook: [`quill-research-manager-builder`](skill/quill-research-manager-builder/SKILL.md),
  with its public backup at <https://github.com/yx0128/quill-skill>.
