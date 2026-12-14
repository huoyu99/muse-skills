# Source health checks and Grok X backend

Open from `references/research-runbook.md` for a health-check request, a degraded login-backed source, or any Grok session/build message. Yu's root adaptation outranks this file: browser-cookie reading stays off and no paid source is registered or pitched unless yu explicitly agrees.

## Doctor health check

Trigger: the user asks "is X working?", "why is a source missing?", "what's broken?", "did setup work?", or a run returned less than expected.

Run `"${LAST30DAYS_PYTHON}" "${SKILL_DIR}/scripts/last30days.py" doctor` (append `--json` for the machine contract) and relay the audit and fix prescriptions.

- `doctor` renders a four-state audit, one line per source: **WORKING** (verified this run/last run or keyless-always-on), **TURNED ON - UNVERIFIED** (configured/opted-in but no run evidence), **NOT WORKING** (configured but failing, or the last run errored), **COULD BE ON** (available, not yet configured). Plus a **CLI-health** block for sources that need a downloaded binary and indented **backup/comment** sub-lanes.
- `doctor --postmortem` reads the last run's `last-report.json` and reports what actually broke per source (Failed/Partial/Succeeded with fix hints). Reach for it right after a run that returned less than expected.
- `doctor --probe` runs a bounded live test (free HTTP and keyless CLI sources only; credit-gated sources are never probed) to verify WORKING instead of guessing. The same bounded probe auto-fires on a plain `doctor` when there is no fresh run. Per-source probe deadline is `LAST30DAYS_DOCTOR_PROBE_TIMEOUT` (default 10s).

**Standing rule before login-backed research.** Before research that depends on login-backed sources (X via cookies, Reddit's ScrapeCreators backfill), consult `doctor --cached --json`. It serves the report cached at `~/.config/last30days/doctor-cache.json` within its TTL (`LAST30DAYS_DOCTOR_TTL` seconds, default 900) for the cost of one file read. Re-run live `doctor` only when the cache is stale or the previous run reported a degraded login-backed source. When X is in `ACTIVE_SOURCES_LIST`, announce its predicted backend from `sources.x.active_backend` (e.g. "X will use: bird") in the pre-research status line.

**Repair gate.** When a repair is requested or doctor indicates a host-specific repair, return to the root **Source repair requested or indicated by doctor** gate and read `references/setup-wizard.md` in full before giving the applicable repair procedure or acting. A doctor result is not authorization to install tools, launch a browser, read cookies, or change configuration; follow the repair entry's consent and host restrictions. For a health-check-only request, relay the audit and repair guidance, then stop; do not fall through to topic planning or research.

## Grok session expiry

The grok CLI backend for X reports `ok`, `expired` (access_token `expires_at` is past), or `missing` (never signed in).

- When doctor reports grok **degraded** with an expiry timestamp, say "Grok session expired at {timestamp}; will attempt refresh at run time. If refresh fails, run `grok login --device-auth`", never "Grok CLI is not signed in".
- An expired access_token does not prove the refresh_token is dead; only a run failing with `auth_revoked` or `invalid_grant` needs a re-login.
- Host-facing copy when `sources.x.run_outcome.state` is `auth-failed` after a prior `ok`: "X used {fallback} after the Grok session expired — run `grok login --device-auth` to restore first-party X."
- Do not proactively install or prompt about grok unless the user asks for first-party X search; the cookie and XAI_API_KEY paths need no Grok subscription.

## Grok build compatibility

X research needs a stable `grok` build at 1.0.46 or newer; the engine audits each new build locally (no credits, no xAI traffic) before staging credentials.

- `unsupported grok CLI version`: the build is older or not stable; suggest updating grok.
- `failed the grok tool-boundary audit`: the build exposed forbidden tools; suggest updating grok, removing the `LAST30DAYS_X_BACKEND=grok` pin, or another X backend.
- `could not complete the grok tool-boundary audit`: retries next run.
- Never bypass the build check or the audit, or retry with unrestricted Grok tools.
