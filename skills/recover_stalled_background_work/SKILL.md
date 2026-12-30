# Recover stalled background work

## Bound every wait before it starts

- Give every external script, notification send, network call and polling loop a timeout and a maximum number of attempts before you run it. A send or poll with no bound can hang for hours while the task around it looks alive.

- Keep side steps off the critical path. A reminder, notification or status message that fails or times out is recorded as unconfirmed and the main work continues, never the other way round.

- Write the exit condition of a polling loop against the states the thing being polled can actually reach, including finished, failed and cancelled. Test the condition once against a finished state before trusting the loop, since a condition that never matches spins until someone notices.

- Prefer waiting on a completion signal the runtime delivers over writing your own poll. When you must poll, cap the total wait and report the last observed state when the cap is reached.

## Notice the stall yourself

- Check work you dispatched instead of assuming it is progressing. When a task shows no activity for about ten minutes, or far longer than its step should take, inspect its actual state in that same turn rather than waiting for the user to ask.

- Verify the state you are about to report. Read the task activity, the process or the service itself before saying work is waiting on CI, a review, an approval or another person, since a stalled task misreported as waiting hides the stall behind a plausible reason.

- Answer a status question from that fresh check, with how long the work has run and when it last did anything. Say plainly when the honest answer is that it is stuck and where. A receipt or signoff record on a task is not processing, so look for actual activity after it.

## Tell the user at once, and report as work lands

- When work stops because it needs the user's decision, approval or scope ruling, message the user in the chat where that work belongs in the same turn. A note on the task, a blocked status, or an approval card sitting unseen is not notification, and the user discovering the block from a screenshot means the report never happened.

- Name the exact decision needed, the options, and what is parked versus still moving, so one short reply from the user unblocks it. Do not bury that ask inside a progress summary.

- Apply the same rule to blocked or approval needing results that arrive from background work. Surface them to the user instead of leaving them recorded where only a later check would find them.

- Report each solved item as it lands when the user asks for incremental reports, one message per solved problem, rather than batching them into a single end of batch summary.

## Do not let an approval block everything

- Treat an approval card the user lets time out as a parked step, not a blocked queue. Move on to other work that needs no approval, keep the parked step recorded with what it waits on, and return to it when the user answers or asks. Never sit idle behind one unanswered card while independent work exists.

## Recover without losing the work

- Establish what already took effect before restarting anything. Check whether the push, send or write already landed, so recovery does not repeat an action that succeeded before the stall.

- Stop the stuck piece and reroute around it. Skip the hung side step, fix the polling condition, or take the direct route to the information, then continue the original task in the same turn instead of reporting the stall and stopping.

- Tell the user what stalled, what you did about it and what state the work is in now, in one report. When the same class of stall repeats, name the pattern and the bound you added so it cannot recur silently.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Split long work into steps that each return a result, so a stall is visible at a step boundary instead of inside one opaque run.

- Put the timeout and the inactivity check into the instructions of any scheduled or delegated job that runs unattended, since a rule kept only in this skill does not reach a worker executing a job body.
