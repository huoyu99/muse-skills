# Worked examples for entity resolution and planning

Open from `references/research-runbook.md` when a resolution or plan shape is unclear. The rules live in the runbook; this file only shows them applied.

## X handle resolution examples

- Bidirectional mapping: Sam Altman resolves company handle @OpenAI; Dario Amodei resolves @AnthropicAI; OpenClaw resolves founder @steipete (Peter Steinberger); Paperclip resolves @dotta; Claude Code resolves @alexalbert__.
- Handles often omit the name: TypeSafe's Diogo Almeida is @CompleteSkeptic.
- Counterpart search shapes: `WebSearch("{TOPIC} company CEO", allowed_domains: ["x.com", "twitter.com"])` for a person, `WebSearch("{FOUNDER_NAME} {TOPIC} founder", ...)` for a product, `WebSearch("{RELATED_PERSON_OR_ENTITY} on X", ...)` for related handles.
- Full pass: Kanye West is `--x-handle=kanyewest --x-related=travisscott,PopBase,HotFreestyle`; Sam Altman is `--x-handle=sama --x-related=OpenAI,TechCrunch`.
- Consistent naming wins: @thedorbrothers, not @DorBrosFan.

## GitHub resolution examples

- Person usernames: Peter Steinberger `steipete`, Matt Van Horn `mvanhorn`, Garry Tan `garrytan`.
- Comparison repos: "X vs Y" passes both, e.g. `--github-repo=openclaw/openclaw,paperclipai/paperclip`.

## Company flags examples

- Ticker: Waymo is `--ticker="GOOGL:Alphabet"`. A person leading two listed companies gets both, e.g. `--ticker="TSLA:Tesla,SPCX:SpaceX"`.
- Company: Palmer Luckey is `--company="Anduril:anduril.com"`.

## Step 0.55 targeting examples

| Topic | WebSearches | Reddit subs | TikTok hashtags | TikTok creators | IG creators | YouTube queries |
|---|---|---|---|---|---|---|
| Kanye West | 2 (subreddit + BULLY news) | `Kanye,WestSubEver,hiphopheads,Music` | `kanyewest,ye,bully` | inferred `kanyewest` | inferred `kanyewest` | `kanye west bully review,kanye west bully reaction` |
| Sam Altman vs Dario | 2 (subreddit + AI CEO news) | `artificial,MachineLearning,OpenAI,ClaudeAI` | `samaltman,openai,anthropic` | skip, CEOs don't TikTok | skip, CEOs don't Reel | `sam altman interview 2026,dario amodei interview 2026` |
| Tella (SaaS) | 2 (subreddit + Tella news) | `SaaS,Entrepreneur,screenrecording,productivity` | `tella,tellaapp,screenrecording` | search `tella screen recorder TikTok` | inferred `tella.tv` | `tella screen recorder review,tella tutorial` |

## Comparison resolution batching

For "OpenClaw vs Hermes vs Paperclip", three searches cover 12 lookups (3 entities x project X handle, GitHub repo, founder X handle, subreddits):

```
WebSearch("OpenClaw Hermes Paperclip github repos AI coding agent")
WebSearch("OpenClaw Hermes Paperclip founders twitter X handles")
WebSearch("OpenClaw Hermes Paperclip reddit subreddits community")
```

Resolved block, all lookup types per entity:

```
Resolved (comparison):
- OpenClaw: X @openclawai | GitHub openclaw/openclaw | Founder @steipete | Reddit r/openclaw, r/AI_Agents
- Hermes: X @hermesagent | GitHub nousresearch/hermes | Founder @NousResearch | Reddit r/hermesagent, r/LocalLLaMA
- Paperclip: X @paperclipai | GitHub dotta/paperclip | Founder @dotta | Reddit r/OpenClawInstall
```

A block listing only project handles, with no founders or GitHub repos, is a Step 0.55 regression.

## Query plan example

```json
{
  "intent": "breaking_news",
  "freshness_mode": "strict_recent",
  "cluster_mode": "story",
  "subqueries": [
    {
      "label": "primary",
      "search_query": "kanye west",
      "ranking_query": "What notable events involving Kanye West happened in the last 30 days?",
      "sources": ["reddit", "x", "hackernews", "youtube", "tiktok", "instagram"],
      "weight": 1.0
    },
    {
      "label": "album",
      "search_query": "kanye west bully album",
      "ranking_query": "How was Kanye West's BULLY album received?",
      "sources": ["youtube", "reddit", "tiktok", "instagram"],
      "weight": 0.8
    },
    {
      "label": "reactions",
      "search_query": "kanye west bully review reaction",
      "ranking_query": "What are the reviews and reactions to Kanye West's BULLY?",
      "sources": ["youtube", "tiktok", "reddit"],
      "weight": 0.6
    }
  ]
}
```

## Disambiguation anchors

- `"kevin rose digg founder"`, not `"kevin rose"` (collides with Kevin Warsh, Leon Rose, Kevin Hart). Ranking: "What has Kevin Rose, founder of Digg, been doing in the last 30 days?"
- `"lan xuezhao basis set ventures"`, not `"lan xuezhao"` (collides with "Lanzhou" food, cdrama edits).
- `"trevin chow compound engineering"`, not `"trevin chow"` (collides with Trevin Wax, Trevin Brown).
- `"tella screen recording"`, not `"tella"` (a soccer player).
- No anchor needed when globally unambiguous: Kanye West, Nvidia, Peter Steinberger/OpenClaw.
- `person_identity_anchors`: `["Digg"]`, `["Pace Capital"]` (never `Stripe payments`).

## Supplemental-results appendix example

```
## WebSearch Supplemental Results

- **Flowtivity** (https://example.com/openclaw-vs-paperclip) — Side-by-side OpenClaw vs Paperclip framework comparison; concludes Paperclip solves coordination, OpenClaw solves execution.
- **Rahul Goyal** (https://example.org/hermes-review) — Honest three-way review: start with Hermes for simplicity, OpenClaw for tinkering, Paperclip only if running multiple agents.
- **Eigent** (https://example.net/openclaw-vs-hermes) — Feature-by-feature OpenClaw vs Hermes for founders; Hermes wins on self-improving skills, OpenClaw on ecosystem breadth.
```
