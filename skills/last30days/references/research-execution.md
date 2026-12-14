# Research execution, supplements, and appendix

Open from `references/research-runbook.md` after Step 0.75, before the engine command. It holds the execution templates, Step 2 host web search supplements, and the Step 2.5 raw-file appendix. Yu's root adaptation outranks this file.

## Step 1: Run the engine

**Precondition gate (local engine).** With host WebSearch, Steps 0.55 and 0.75 are complete and the command passes `--plan -` with the quoted JSON heredoc plus every resolved targeting flag; return to either step if skipped. Without host WebSearch, skip both and pass `--auto-resolve`. Use `--emit=compact` for the standard flow; reserve `--emit md` for inspection. On a Grok Bot host, follow the root routing gate for `references/grok-bot-x.md` before the command. Comparison mode uses the single parallel invocation in `references/comparison.md`, outer targeting for the main entity and per-peer targeting in `--competitors-plan`.

Run in the foreground with a `300000` ms timeout for ordinary research. For `--deep-research`, allow the configured `LAST30DAYS_PERPLEXITY_DEEP_TIMEOUT_SECONDS` (default 600 seconds) plus five minutes. If foreground time is limited, start one managed background task or persistent session and wait for it to finish without resubmitting.

Put only the parsed topic in `{TOPIC}` and pass engine flags separately. Choose quoted heredoc delimiters absent from the topic's or JSON's lines. Never evaluate raw slash input or use shell `$ARGUMENTS`. For a topic matching an administrative command (e.g. `setup`), add `--research-only`; omit it for explicitly requested administrative actions and follow their runtime flow. Run the block directly in the shell tool, never inside `bash -lc '...'` or `zsh -lc '...'` wrappers, whose quotes an apostrophe in the heredoc can close.

```bash
# SKILL_DIR is already bound to the directory containing the loaded root SKILL.md.
# Never rebind it to this reference directory or search other installations.
if [ ! -f "$SKILL_DIR/scripts/last30days.py" ]; then
  echo "ERROR: scripts/last30days.py not found under SKILL_DIR=$SKILL_DIR" >&2
  echo "Re-check SKILL_DIR against the root SKILL.md loaded by the host; never use a reference directory." >&2
  exit 1
fi

# Keep the quoted heredoc outside command substitution: macOS Bash 3.2
# can misparse apostrophes/backticks in a heredoc nested inside $(...).
IFS= read -r -d '' RESEARCH_TOPIC <<'TOPIC_EOF' || true
{TOPIC}
TOPIC_EOF
# read reaches EOF without a NUL delimiter; drop the heredoc's final newline.
RESEARCH_TOPIC=${RESEARCH_TOPIC%$'\n'}
"${LAST30DAYS_PYTHON}" "${SKILL_DIR}/scripts/last30days.py" "$RESEARCH_TOPIC" --emit=compact --save-dir="${LAST30DAYS_MEMORY_DIR}" --save-suffix=v3
```

With Steps 0.55/0.75 done, add the targeting flags to the invocation line and feed the plan on stdin (`--plan -` reads JSON from stdin; the quoted delimiter keeps apostrophes, dollar signs, and backticks literal without a temporary file):

```bash
"${LAST30DAYS_PYTHON}" "${SKILL_DIR}/scripts/last30days.py" "$RESEARCH_TOPIC" --emit=compact --save-dir="${LAST30DAYS_MEMORY_DIR}" --save-suffix=v3 --plan - <<'PLAN_EOF'
{QUERY_PLAN_JSON_FROM_STEP_0.75}
PLAN_EOF
```

Targeting flags, omitting any unresolved value: `--x-handle`, `--x-related`, `--official-site`, `--no-x-handle`, `--subreddits`, `--dedicated-subreddits`, `--tiktok-hashtags`, `--devto-tags`, `--tiktok-creators`, `--ig-creators`, `--ig-creator-feed`, `--devto-tags`, `--ticker`, `--company`, `--jobs-board`, `--employer`, `--linkedin`, `--email`, `--github-user`, `--github-repo`, `--trustpilot-domain`, `--podcast-channels`, plus lane flags from `references/research-source-lanes.md`. Without host WebSearch add `--auto-resolve` instead of `--plan`; under a detected agent host, a local run with neither exits 2 (LAW 7).

When host Reddit threads or TikTok/Instagram URLs were found, send one JSON object containing the plan and evidence, with each used source's matching flag and field, every value serialized as JSON, unused flags and fields omitted together. With one stdin flag, send its bare JSON as above.

```bash
"${LAST30DAYS_PYTHON}" "${SKILL_DIR}/scripts/last30days.py" "$RESEARCH_TOPIC" --emit=compact --save-dir="${LAST30DAYS_MEMORY_DIR}" --save-suffix=v3 --plan - --reddit-threads - --shortform-urls - <<'INPUT_EOF'
{
  "plan": {QUERY_PLAN_JSON_FROM_STEP_0.75},
  "reddit_threads": {"schema":"last30days-reddit-threads/1","topic":"{TOPIC}","threads":[{"url":"{THREAD_URL}"}]},
  "shortform_urls": {"schema":"last30days-shortform-urls/1","topic":"{TOPIC}","urls":[{"url":"{POST_URL}"}]}
}
INPUT_EOF
```

**Read the entire output**: top ranked clusters (not every item), `## Stats`, `## Posts by @handle`, `## Polymarket Markets`, the quote pool `## Top Community Comments`, the footer, and the format checklist. The saved raw file is the archive.

- YouTube items: `**{video_id}** (score:N) {channel_name} [N views, N likes]`, title, URL, transcript highlights, optional full transcript. Quote highlights directly, attributed to the channel. Top comments (default-on with a ScrapeCreators key; suppress via `EXCLUDE_SOURCES=youtube_comments`) are quoted with like counts, attributed to the commenter; highlights and comments are complementary, use both. Count them in synthesis and stats.
- TikTok items: `**{TK_id}** (score:N) @{creator} [N views, N likes]`, caption, URL, hashtags, optional caption snippet. Count them in synthesis and stats.
- Instagram Reels items: `**{IG_id}** (score:N) @{creator} (date) [N views, N likes]`, caption, URL, optional transcript. Count them; weight alongside TikTok.

Engine options the user may pass (`--days`, `--quick`, `--deep`, `--register`, caps, freshness, publish, debug, store, Polymarket keywords) are listed in `references/research-source-lanes.md`.

## Step 2: Host web search supplements

Skip if host web search is unavailable. Otherwise, after the engine finishes, supplement with blogs, tutorials, and news through one post-engine isolated web search dispatch. This budget is separate from Step 0.55; pre-research searches do not count against it. For every research mode on a host with web search, supplements run after the engine; web search alone never replaces the engine.

- Default 3 supplements. Drop to 2 if the engine returned 80+ items and the topic is niche enough that extra web context would be noise. Zero is almost never correct: the social-first engine misses long-form analysis, critic reactions, and news context, so run at least 2. Ceiling 3; 5+ pushed runtimes to 9 minutes.
- Filter supplements to the report window; if the tool cannot apply both bounds, check the publication date.
- Queries by `QUERY_TYPE`: RECOMMENDATIONS `best {TOPIC} recommendations`, `{TOPIC} list examples`, `most popular {TOPIC}` (specific names, not generic advice). NEWS `{TOPIC} news`, `{TOPIC} announcement update`. PROMPTING `{TOPIC} prompts examples`, `{TOPIC} techniques tips` (techniques for copy-paste prompts). GENERAL `{TOPIC}`, `{TOPIC} discussion`.
- Use the user's exact terminology; do not substitute or add tech names from your knowledge. Exclude reddit.com, x.com, twitter.com (covered by the engine). Include blogs, tutorials, docs, news, GitHub repos.
- LAW 1: meet higher-priority host/tool and user citation requirements with inline links; the `🌐 Web:` footer and raw-file appendix never substitute. End at the invitation, with no source list.

## Step 2.5: Append supplements to the saved raw file

Mandatory: every Step 2 supplement is appended to the saved raw file under `LAST30DAYS_MEMORY_DIR` (engine default `~/Documents/Last30Days`; yu's config points it at the research folder), so future sessions can trace which sources informed the synthesis. If it resolves empty, saving was disabled: skip, create nothing elsewhere.

Coverage, not strict equality: the `## WebSearch Supplemental Results` section covers every web source that informed the synthesis, including cited pre-research results (common on `--hiring-signals` runs). If a source shaped a claim, it gets a bullet. With no supplements and no cited pre-research, skip rather than writing an empty section.

1. Locate the raw file from the engine's `[last30days] Saved output to {path}` log line, never a hardcoded path. Single-topic: the one Markdown raw file. Comparison: the `[last30days] Comparison artifact set: main=...; peers=...` line lists per-entity files; append the same section to every listed Markdown raw file, since the synthesis draws from all of them and there is no merged Markdown file. For HTML/JSON-only artifacts, never append Markdown text to `.html` or `.json`; keep the appendix in the Markdown raw artifacts from the source run.
2. Append the section at the end of each target file, one bullet per result, each bullet one line with no sub-bullets: `- **{Publisher}** ({verbatim url}) — {1-2 sentence excerpt}`. Publisher is the site name or author. Example in `references/research-resolution-examples.md`.
