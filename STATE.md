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
| Snapshot time | **2026-12-12 03:44:36 UTC** (`2026-12-12 14:44:36 AEDT`); pre-publication snapshot |
| Wall-clock elapsed | **8 min 34 s** at this snapshot; update after release |
| OpenCode | **2.5.1** |
| Provider / model | **`opencode-go` / `gpt-6-luna`** |
| Input / output / reasoning / cache read / cache write | **135 / 8,342 / 18,470 / 2,703,235 / 97,369** |
| Raw token total / provider cost | **2,827,551 / $0.000000 USD** at this snapshot |
| App repository | <https://github.com/yx0128/quill-research-manager> |
| Skill backup | <https://github.com/yx0128/quill-skill> |

This session created a separate project folder and GitHub repository from the
existing tested implementation, updated repository and Pages paths, refreshed the
reproduction notes, ran the full verification suite, and improved/published the
reusable skill with a safer ephemeral Chrome DevTools port. Reusing the matching
implementation avoided rebuilding the same app and reduced unnecessary work.

### Current session token accounting

This pre-publication snapshot will be refreshed after the release. Raw total is
the sum of input, output, reasoning, cache-read, and cache-write tokens.

| Bucket | Tokens |
| --- | ---: |
| Input | 135 |
| Output | 8,342 |
| Reasoning | 18,470 |
| Cache read | 2,703,235 |
| Cache write | 97,369 |
| **Raw total** | **2,827,551** |
| Provider-reported cost | $0.000000 USD at this snapshot |

### Verification in this project copy

- `npm run typecheck` — clean.
- `npm test` — 31 / 31 passing.
- `npm run build` — production build succeeded (267.08 KB JS, 34.84 KB CSS).
- `QUILL_URL=http://127.0.0.1:4319 node scripts/smoke.mjs` — 9 / 9 passing.
- `npm run build:pages` — static demo build succeeded with this repository's base
  path.
- `QUILL_URL=http://127.0.0.1:4174/quill-research-manager/ node scripts/smoke.mjs`
  — 10 / 10 passing.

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
installation, tests, browser checks, and GitHub/CI time. Cost is the
provider-reported value; zero does not establish that the work was free. Cache
reads are included in the raw total and should not be described as fresh output.

## Credits

- Original application: **OpenCode 2.4.4** with
  **`opencode-go/deepseek-v4.1-flash`**.
- Current project and release work: **OpenCode 2.5.1** with
  **`opencode-go/gpt-6-luna`**.
- Reusable build playbook: [`quill-research-manager-builder`](skill/quill-research-manager-builder/SKILL.md),
  with its public backup at <https://github.com/yx0128/quill-skill>.
