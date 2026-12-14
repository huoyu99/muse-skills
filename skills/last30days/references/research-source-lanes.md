# Conditional source lanes for topic research

Open from `references/research-runbook.md` only when a trigger below fires. Yu's root adaptation outranks every lane here: browser-cookie reading stays off, no ScrapeCreators registration or paid quota, and TikTok/Instagram stay off unless yu explicitly agrees. Never pitch a lane yu has closed.

## Hosted API route

Trigger: `--diagnose --include-research-backend` reports `research_backend=hosted`.

- Before submitting, check the root's HTML/export intent. Stop before a hosted search when the user asked for HTML as the main output or an additional copy, including natural language such as "give me a shareable HTML brief". Ask whether to run locally to produce the HTML.
- Ask whether to run locally for an explicit comparison or competitor request, before peer discovery or submitting a hosted search. Per-entity research, peer discovery, and comparison synthesis use the local route. Wait for the user's choice. If local, leave `LAST30DAYS_API_BASE` unset for this run, repeat diagnosis, and follow the local route.
- For a supported hosted request, announce the hosted backend without listing local sources. Run Step 0.45, skip Steps 0.5 through 0.75, and use the first Step 1 command in `references/research-execution.md` without `--plan`, `--auto-resolve`, host-generated targeting flags, or host X/Reddit envelopes. This applies to named entities as well.
- Preserve explicit user scope and output requests. Surface any unsupported-option error before offering a local run. Relay the server's finished report and its citations.

## Source display names

`--diagnose` JSON `available_sources` is `ACTIVE_SOURCES_LIST`, computed after credential resolution. Display names: `reddit` Reddit, `hackernews` Hacker News, `polymarket` Polymarket, `github` GitHub, `digg` Digg, `x` X, `youtube` YouTube, `podcasts` Podcasts, `tiktok` TikTok, `instagram` Instagram, `threads` Threads, `pinterest` Pinterest, `linkedin` LinkedIn, `bluesky` Bluesky, `perplexity` Perplexity, `grounding` Web, `jobs` Jobs, `meta_ads` Meta Ads, `corpus` Your files, `dripstack` DripStack, `v2ex` V2EX, `juejin` Juejin.


## Local corpus source

Trigger: the user asks to include their own notes/documents, or `LAST30DAYS_CORPUS_DIRS` is configured.

- Preserve each supplied directory as a repeatable `--corpus <dir>` flag. `LAST30DAYS_CORPUS_DIRS` activates persistent registered directories automatically.
- Do not WebSearch, upload, quote into a hosted request, or otherwise expose those paths or contents.
- Corpus retrieval is an offline lane; its candidates bypass remote reranker/fun-scoring prompts and use deterministic local scoring. Matches render under the 🔒 **From your files** badge.
- The recency window uses file modification time; add `--corpus-all-time` only when the user explicitly asks to include older files.
- Corpus evidence is excluded from `--publish-html`, `library feed --publish`, and agent JSON by default. `LAST30DAYS_CORPUS_IN_EXPORT=1` is the explicit agent-JSON privacy opt-in; never enable it on the user's behalf.
- A configured corpus alongside `LAST30DAYS_API_KEY`/`LAST30DAYS_API_BASE` deliberately bypasses the hosted backend and runs locally.

## Perplexity and deep research (paid; explicit request only)

- `--perplexity-search-type fast` (or `web`): pass only when the user asks for Perplexity Fast Search or a specific search type; never on your own initiative or because a key is configured. It changes only direct Perplexity Search API and Agent `web_search` requests, does not enable the Perplexity source (add the source only if the user also asked for Perplexity), and needs a direct `PERPLEXITY_API_KEY`; OpenRouter Sonar ignores it.
- Perplexity source: use only when requested (including Deep Research or paid grounded synthesis) or enabled in `INCLUDE_SOURCES`/`--search`. Prefer `PERPLEXITY_API_KEY`. In direct mode, `agent` (default, deprecated alias `sonar`) forces `web_search`, its only tool, for citations, with bounded steps and local instructions; `search` returns raw rows and `both` combines them. `OPENROUTER_API_KEY` uses one synchronous Sonar call in every mode. Use `LAST30DAYS_PERPLEXITY_AGENT_PRESET` only with a direct key at the user's request. Cap at one whole-topic subquery per command across competitors. Skip thin-source retries.
- `--deep-research` requires one normal positional topic. Exclude discovery, drill, cached-only, competitor, and vs modes. Use one paid background `high` preset with a direct key, or synchronous `perplexity/sonar-deep-research` with OpenRouter. A local timeout can leave the remote job running. Report safe model and response metadata. Keep headers and raw tool traces private.

## Web pin

Before host search, check `doctor --cached --json` `sources.web.pinned`, passing any explicit `--web-backend`. A pin uses no-host planning; `none` disables web. Do not read credential files.

## Reddit backend pin

Reddit defaults to the free keyless backend. With `SCRAPECREATORS_API_KEY`, ScrapeCreators Reddit search backfills when the free path returns fewer than 5 items (at most one backfill per distinct query, date window, and subreddit set per run, roughly 10 API calls at default depth). To avoid that spend, suggest `LAST30DAYS_REDDIT_SC_MIN_ITEMS=0` (backfill only when the free path returns nothing; any other `<N>` backfills below N). If public Reddit is shallow, bot-gated, or missing nested comments, suggest `LAST30DAYS_REDDIT_BACKEND=scrapecreators` with the key to make ScrapeCreators primary, free path as fallback. Do not set these automatically for normal runs. For yu, do not propose registering ScrapeCreators; this applies only if a key already exists with yu's agreement.

## Trustpilot lane (Step 0.5d)

Trigger: company/brand/service topic and `--diagnose` reports `trustpilot_can_run: true` (a fresh `trustpilot-pp-cli` session or a cached company record; the engine never opens a browser, so otherwise the lane skips). When false, skip: no lookup, no flag. Also skip for a person, event, or abstract concept, or `EXCLUDE_SOURCES=trustpilot`.

- Pages are keyed by domain (`www.thriftbooks.com`), not company name; a bare name 404s. Passing `--trustpilot-domain` (or a per-entity `trustpilot_domain` in `--competitors-plan`) activates the opt-in source for that run without `INCLUDE_SOURCES=trustpilot`.
- You usually already have the domain: the Step 0.55 positioning step fetches the official site, so capture the bare hostname there. Otherwise one lookup: `WebSearch("{TOPIC} official site")`. Pass `--trustpilot-domain={domain}`.
- The flag is used verbatim and bypasses the engine's brand-shape gate, so it also unlocks multi-word company names ("Stanley Steemer carpet cleaning").
- Comparisons: per-entity `trustpilot_domain` in each peer's `--competitors-plan` entry; the main topic's domain rides the outer `--trustpilot-domain` flag (the engine does not read a main-topic entry out of the plan).
- A miss is not fatal. Without the flag, the engine resolves name to domain itself only when Trustpilot is already active (`INCLUDE_SOURCES=trustpilot` or `--search` includes it); headless `--auto-resolve` fills a hint the engine verifies, but that hint alone does not activate the source. Resolve the flag when the domain is already in hand or the company name is ambiguous.
- Store `RESOLVED_TRUSTPILOT_DOMAIN`.

## Amazon buyer-signal lane (Step 0.5e)

Trigger: `--diagnose` reports a non-null `amazon_backend`: `brightdata` (Bright Data CLI on PATH and logged in) or `treg` (`TREG_API_KEY` set and store is amazon.com). If null, skip entirely: do not mention it or suggest installing it mid-run. Also skip when the topic has no consumer-product dimension or `EXCLUDE_SOURCES=amazon`.

Ask: would recent Amazon buyer sentiment materially inform this report? Not "is this shopping".

| Topic | Fires? | `--amazon-query` |
|---|---|---|
| "Weber Grills" | Yes, brand topic where review signal is core evidence | `Weber grill` |
| "best bluetooth speaker under $100" | Yes, buying question | `bluetooth speaker` |
| "Bentgo Box" | Yes, brand line | `Bentgo lunch box` |
| "Matt Van Horn" (CEO of June) | Yes, keyword is the company's product, not the person | `June Oven` |
| "Kanye West" | No, person/culture topic | - |
| "the 2026 election" | No, nothing to buy | - |

- The keyword is yours to choose and often not the topic. Map person to company to product line using what you know plus Step 0.55. Searching Amazon for a CEO's name returns nothing; the product returns the signal.
- Phrase brand plus category, never bare brand. A bare brand lands on Amazon's ad-heavy page 1 and can miss the brand's own bestsellers: a live `Bentgo` search returned 57 competitor ads and missed the flagship, while `Bentgo lunch box` surfaced it.
- `--search` is replace-not-add. Include the full intended set, e.g. `--search reddit,x,youtube,amazon`, never a bare `--search amazon`.
- Cost and latency: one credit for the product search plus one per review pull, 4 per typical run against a 5,000/month free tier. Review sampling adds roughly 30 seconds to 2 minutes at default depth. Quick depth pulls no reviews.
- Store `AMAZON_QUERY`; pass `--amazon-query="{AMAZON_QUERY}"` and add `amazon` to `--search`.

## Meta Ads lane (Step 0.5f)

Trigger: `SCRAPECREATORS_API_KEY` configured (`--diagnose` reports `has_scrapecreators`). Without it, skip entirely: do not mention it, do not suggest signing up mid-run. Also skip when no brand's advertising is evidence or `EXCLUDE_SOURCES=meta_ads`. For yu this lane stays off unless yu explicitly agrees to the paid source.

Ask: is there a brand here whose own paid message is evidence? The lane answers "what is this company paying to say right now": live creatives, products pushed, promo codes, what video ads say out loud. It is not a conversation source.

| Topic | Fires? | Why |
|---|---|---|
| Consumer brand | Yes | Paid message next to customer reaction |
| Retailer or membership warehouse | Yes | Current promotions and seasonal push |
| Direct-to-consumer startup | Yes | Positioning shows in ad copy first |
| Person, executive, creator | No | People do not run Ad Library campaigns; use their company as topic |
| AI tool, framework, developer product | No | Resolution returns unrelated advertisers; one live check returned 1,467 wrong-entity ads |
| News, politics, culture | No | Nothing to resolve; spends a credit finding out |

- Resolution can pick the wrong company, and the footer tells you: the 📣 footer line names the page resolved and says `matched by partial name` on the weakest match. If wrong, find the real page id and re-run with `--meta-ads-page`: `WebSearch("{TOPIC} facebook ad library")`, open the result, take the digits from `view_all_page_id=`. A `facebook.com/<name>` vanity URL is not a page id and the flag rejects it.
- A brand advertising under product-line names still resolves; matching works both directions. A brand whose pages share no word with the topic does not; that is the override's main use.
- The window means launched, not running. Items are creatives that started inside the last 30 days. Older long-running creatives are counted on the footer but never ranked.
- `--search` is replace-not-add: `--search reddit,x,youtube,meta_ads`, never bare `--search meta_ads`.
- Cost and latency: one or two credits to resolve, up to two more for creatives, up to three for video transcripts, at most seven per default-depth run against a 10,000-call free tier. Transcripts add roughly 15 to 45 seconds. Quick depth pulls no transcripts, though it still spends the resolve and one page.
- Store `META_ADS_PAGE`; add `meta_ads` to `--search`, pass `--meta-ads-page="{META_ADS_PAGE}"` only when you have a page id.

## Engine options passed through from the user's command

- `--days=N` look back N days instead of 30; `--lookback-days=N` is the same flag. `--as-of=YYYY-MM-DD` end date; `--days` counts back from it.
- `--quick` faster, fewer sources (8-12 each). Default balanced (20-30 each). `--deep` comprehensive (50-70 Reddit, 40-60 X).
- `--register={default,exec,dev,creator,eli5}` audience template for the standard single-topic brief. Pass through; never topic text. Registers do not apply to JSON, discover, drill, library, or comparison output.
- `--max-results=N`, `--max-per-source=N`, `--max-source-fetches=N` raise ranked-pool, per-stream, and per-source fetch caps on high-volume topics where defaults under-cover (issue #716).
- `--verify-freshness` / `--no-verify-freshness` re-check source-grounded claims after research, or explicitly disable that check.
- `--synthesis-file=PATH` Markdown synthesis to embed in `--emit=html` output (HTML-as-deliverable flow).
- `--publish-password=PASS` shared password for `--publish-html` / `--publish`; prefer `LAST30DAYS_PUBLISH_PASSWORD` in the environment so the secret never appears in process lists.
- `--debug` HTTP debug logging, troubleshooting only. `--store` persist ranked findings to the SQLite research store.
- `--polymarket-keywords="kw1,kw2"` disambiguate Polymarket for ambiguous single-token topics ("Warriors" to `nba,gsw,golden-state`).
