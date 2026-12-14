# First-run setup and source repair

Read when either root setup or repair gate applies. After onboarding, resume the original requested route, including discovery; do not replace it with ordinary topic research.

## yu adaptation (2026-12-13, overrides the generic flow below)

For yu, browser-cookie reads are permanently off (`FROM_BROWSER=off`, `BROWSER_CONSENT=false` in `~/.config/last30days/.env`): do not read yu's X or Reddit login state. Do not register ScrapeCreators or spend any paid quota; TikTok and Instagram stay off. Skip the wizard's cookie-consent and ScrapeCreators offer steps and do not re-raise them. Use those steps, in the detail files, only if yu explicitly reverses this decision in the current request. Everything else here - first-run detection, repair authorization, host routing, manual configuration - still applies.

## Repair entry

For a requested repair or a doctor's host-specific prescription, including when `SETUP_COMPLETE=true`, go directly to the applicable subsection of `references/setup-manual-and-repair.md` (read it with `muse.read` first). Skip Step 0, its welcome, offers, source-tier prompts, and topic picker. The manual guide's completion tail applies only to onboarding: during repair, do not write `SETUP_COMPLETE=true` and do not start research unless it was requested. Return to the original request after the authorized repair or repair guidance.

Carry out only the authorized repair. Reading this guide or a doctor prescription does not authorize installs, browser launches, cookie reads, or configuration writes. Browser access requires explicit browser-cookie consent; existing authorization still applies, and a refusal, skip, or no answer is not consent. On a `LAST30DAYS_HOST=grok-bot` host, use only the Grok Bot X repair subsection for X; never read a browser session or use the Linux / Mac mini repair. Preserve the MacBook exception, human login handoff, and block/challenge/rate-limit stop rules in the applicable subsection.

## Step 0: first-run setup

Execute Step 0 before topic research, even when the user provided a topic; preserve that topic (for example `/last30days Mercer Island`) while handling the first-run choice. Declining or skipping X must never stop the requested research. For yu, the adaptation above settles the cookie and ScrapeCreators choices in advance, so setup is the cookie-free path with no consent or offer questions.

**Research Continuation Override (dominates every optional onboarding step):** when the invocation already includes a topic and the user declines X/browser-cookie access inside Auto setup, run the cookie-free setup path, then immediately research that topic with the sources that are available. When the user chooses Skip for now, mark setup complete and immediately research without running setup. In either case, skip the ScrapeCreators offer, source-tier prompt, retry prompt, and first-topic picker until after the useful research response, and do not ask another X question in the same run. After the findings, report X once as an optional omitted source without an unlock pitch, then resume the deferred onboarding in the same run: present the ScrapeCreators offer, and source opt-in if a key gets saved. Deferred is not dropped - `SETUP_COMPLETE=true` is already written, so a later invocation skips Step 0 entirely and this run is the only chance to make the offer. The first-topic picker stays skipped (a topic was already supplied), and the resume never re-asks X/browser-cookie consent. Browser-cookie reads still require explicit consent; a skip or no answer is never consent. For yu, the deferred offer and the X report are both skipped under the adaptation above.

**You are the conversational driver.** The Python setup script does only mechanical work (cookie reads, tool installs, the GitHub device-auth flow); it cannot prompt the user, because it runs as a non-interactive subprocess. Consent happens in chat: you ask, the user answers, and you gate each subprocess call on the answer. Do not just run `setup` and report the result.

**First-run detection (silent, no commands, no output to user):**

- If `SETUP_COMPLETE=true` is available from process env, project config (`.claude/last30days.env`), global config (`~/.config/last30days/.env`), or the setup check reports configured credentials, skip Step 0 entirely and return to the root dispatch for the original request (for topic research, the research runbook's Parse User Intent). Do not announce that setup is complete.
- Do not treat the absence of `~/.config/last30days/.env` alone as a first run. Credentials may live in process env, project config, macOS Keychain (`last30days-<KEY>`), pass(1), or host-provided auth.
- Detect first-run from key presence and setup status, not by dumping files. Do not print `.env` contents or credential values.
- `--preflight` is an opt-in inspector (what this run would read or write, ignored project config). Do not run it as a required first-run step.
- If no setup marker or credential source is present, this is a first run.

## Host routing: run exactly one branch

Read `references/setup-host-flows.md` with `muse.read` and run the one branch that matches the host, in order, subject to the Research Continuation Override and the yu adaptation:

- **Claude Code (has WebSearch and AskUserQuestion):** the modal flow - welcome inside the setup modal, Auto/Manual/Skip choice, cookie consent, Reddit session offer (only after an X yes), ScrapeCreators offer, source opt-in, first-topic picker. Do not replace the modal flow with silent setup or prose-only onboarding.
- **OpenClaw, Codex, Cursor, Gemini CLI, raw CLI (no modals):** the non-modal prose flow - the same work conversationally, relaying the engine `--welcome` output verbatim and waiting where it says to wait. Cursor stays in this branch.
- **Grok Bot (`LAST30DAYS_HOST=grok-bot`):** the Grok Bot prose flow - the bot's own X tools come first, any backup key is written only through the engine, and no browser session is read.
- **Manual setup chosen, or hand configuration wanted:** `references/setup-manual-and-repair.md`, then back to the host flow's first-topic picker if onboarding.

The ScrapeCreators offer and source opt-in shared by all three branches live in `references/setup-scrapecreators.md`; the host flows say when to read it. For yu both are skipped (see the adaptation above).

Setup, in every branch, best-effort installs the free CLIs - yt-dlp (YouTube), Digg, arXiv, Techmeme, News RSS, Yahoo Finance - and reports what was found and installed, including whether each CLI landed on the agent subprocess PATH (active) or off it (installed but not yet active). The branch text in the detail file has the exact commands, consent wording, and platform rules.

## Completion

Once `SETUP_COMPLETE=true` is written, onboarding is over: no welcome, no modals, no topic picker on later runs - go straight to the original request. Setup stdout is what this run installed, not the runtime source list; the engine diagnostic at research confirmation is authoritative. For Codex desktop, Cursor, Gemini CLI, and raw folder-mode hosts, hidden `.claude/last30days.env` project config is ignored unless `LAST30DAYS_TRUST_PROJECT_CONFIG=1` is set from the process environment or global config; only report a project file as active when the engine reports it as the config source.

Keys the user pastes are persisted only through the engine's key-write path (`setup --store-key <NAME>`, value on stdin, masked in output), never by an ad-hoc shell write or interpolated into a command line, and never echoed back. A `"persisted": false` result means the write failed: say so and do not claim the source is active.

## Detail Files

- `references/setup-host-flows.md` - the three first-run branches in full: Claude Code modal flow (exact welcome, setup, and cookie-consent wording), non-modal prose flow, and Grok Bot prose flow (X tools first, backup key, host-lane envelope). Open with `muse.read` when Step 0 runs and the host branch is chosen.
- `references/setup-scrapecreators.md` - the ScrapeCreators offer and source opt-in in modal and prose form: credit-spend disclosure, GitHub device-code signup (`--github-start` / `--github-poll`) and its error cases, and the recommended/everything `INCLUDE_SOURCES` tiers. Open when a host flow reaches the offer step; for yu, only if yu explicitly reverses the no-registration decision.
- `references/setup-manual-and-repair.md` - the manual setup guide and every repair subsection: X options (bearer, Grok CLI, browser cookies, xAI, Xquik, manual cookies), Grok Bot X repair, Linux / Mac mini X repair (agentcookie sidecar, live Chrome over CDP), Reddit, YouTube, Digg, GitHub, and other optional sources, plus the never-overwrite-`.env` rules. Open for Manual setup, hand configuration, or any requested or doctor-prescribed repair.
