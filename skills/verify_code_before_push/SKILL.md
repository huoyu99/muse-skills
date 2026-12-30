# Verify code before pushing

## Check API signatures against their definitions

- Read the exact definition of every external call you write or touch, from the source or reference docs of the version the lockfile pins. Examples, blog snippets and memory of an older version do not establish a signature.

- Check each parameter in full before writing the call, covering its type, whether it is passed by value or by reference, ownership and lifetime, and the return type. A call with one parameter checked and the rest guessed fails one parameter per CI round.

- Confirm every enum variant, field and constant you name exists in that version. A plausible variant name is a guess until the definition shows it.

- Recheck the whole call site after any fix to it, and every sibling call into the same API. A repair written from the same unchecked assumption can introduce the next error on the same line.

- Apply the same check to APIs inside the repo that you did not write in this batch, such as framework widgets and helpers from another module. A plausible method name or argument is still a guess until its definition is read.

- Check a new function you add against the actual values at its call sites before fixing its parameter types. Grep the callers and read the type of each value passed, because a parameter typed from intention rather than from the data fails at the first compile the user runs.

## Trace the knock-on points of a shared change

- List every place a protocol message, enum, struct field or default is mirrored before you push, covering roundtrip and serialization test entries, every constructor, exhaustive matches and destructuring sites.

- Search other languages and config in the repo for hardcoded copies of the value you changed, such as a protocol version number, a default style name or a feature flag. A change that compiles in one language can silently desync the other.

- Check tests that assert the old default and documentation links whose targets must be in scope. Both fail gates that a compile check never reaches.

- Treat a change to the meaning of a message, function or gating condition as a shared change even when no signature moves. Grep every caller and every test and fixture that exercises it, and check each one against the new meaning, because tests written for the old meaning fail in CI while production behavior is correct.

- When you add an enum variant, grep the whole repo for that enum and check every exhaustive match on every platform, every array or list indexed by variant order, and every documentation list of the variants. A variant inserted in the middle silently shifts order indexed data, and a match on another platform fails a job you may not build locally.

- Enumerate the parallel entry paths that reach the same outcome, such as mouse and keyboard triggers, or recording a setting, validating it, displaying it and acting on it. Check each path for the same gating, focus loss, privacy and feedback behavior, and report a conclusion for each path rather than for the feature as a whole. Fixing one path and leaving its twin is how the same bug returns wearing the other trigger.

- Regenerate lockfiles with the package manager instead of merging them by hand, then read what the regeneration upgraded. A silent patch upgrade can deprecate an API another gate then rejects.

## Enumerate the gates before the first push

- Read the CI configuration and list every gate the batch must pass, such as formatting with the project config, lint, license or dependency checks, documentation builds, tests and each platform job. Run locally every gate you can, in the project configuration rather than tool defaults.

- Name the parts you cannot build or run locally, such as another platform target or a tree you may only read. Static checks on those parts are progress, and the report keeps them labeled uncompiled until CI or the user's machine proves them.

- Fix the whole class before pushing again. When CI reports one instance, search the batch for every instance of the same pattern and check them all, so the next round is not spent on the sibling you already knew about.

- Classify each new failure against the previous ones before fixing it, and say whether it is the same class or a new one. A repeat of the same class means the earlier check was incomplete, and the fix widens to every site that check should have covered.

- Classify a commit by the files it touches, not by its intent. A commit that touches source or test files is not a documentation commit, and it gets the full checks however small the change looks.

- Read every deleted line in the diff before pushing, including its comment, and name why each deletion is intended. A deleted test fixture line whose comment explains what it sets up is a revert of an earlier fix, and it fails exactly the test it was added for.

- Do not let a new sensor, poll or gate veto a path that already works until its reading is proven on the target machine. When the reading is uncertain or contradicts the event that started the path, default to not vetoing, and keep a bounded fallback such as a duration cap instead. A platform state query can report the opposite of reality under remapped buttons or drivers, and a load bearing misreading breaks the working path it was meant to protect.

- Write the tests before the code for state machine, gating and timeout changes, and settle any test that disagrees with the intended behavior before delivery. These paths fail on the user's machine in ways static reading does not reach.

## Deliver a package the user must compile

- Diff every staged file against the latest verified baseline and the newest version from earlier batches before packaging, because a stale staging copy silently undoes fixes that already passed.

- Build one cumulative package from the last verified baseline, taking the newest version of each file and hash checking the result. One overlay the user applies once replaces a stack of batch packages applied in order, which is where wrong versions creep in.

- Syntax check the exact package you are about to send, personally, file by file, after extracting it. A parse check such as `rustfmt --edition 2024 --config skip_children=true --emit stdout` on each source file catches bracket and grammar errors a logic review never sees, and a package that fails it does not go out.

- Run both the parse check and the format check on every delivered file, under the project configuration rather than tool defaults, and report both results as measured. Passing one says nothing about the other, and a delivery that ran only the parse check fails the format gate on a line that was merely too long.

- Map every changed file to the artifact it lands in, then verify from the build script itself which artifacts that script actually builds. Name each binary or library the user must rebuild, re-register or restart, and each host application that must reopen to load a replaced library. A settings change tested in a settings binary the build script never rebuilt looks exactly like a fix that does not work.

- Write syntax checking into every review or detection brief by name, and state what a review did not cover when you report it. Forwarding a package another agent assembled does not transfer the check, and a review scoped to logic leaves the syntax gate owned by nobody.

## Read the CI result that belongs to this push

- Identify the run before reading its log or reporting a cause. Match the run number or ID, branch and head commit against the push you are reporting on, because a log opened from an earlier run describes an older failure and sends the fix after a problem already gone.

- State the run and head commit beside any CI cause you report. When the newest run for the branch has a different head than the log you read, read that run instead and correct any cause already reported from the older one.

- Treat a cancelled or timed out job as its own result, not as a code failure. Read which step it stopped in and how long it ran before naming a cause, since a job cancelled in a cache or cleanup step after its tests passed needs a budget or step change, not a code fix.

## Report the result

- Before diagnosing a failure the user reports after a fix, confirm the running binary actually contains the fix and read the log or state that shows why the path closed. Do not present a guessed cause, such as a leftover test config line, as the likely one. Label a guess as a guess and ask for the log in the same message.

- Name what was checked, against which pinned version, and which gates actually ran. For a delivered package, name the baseline it was diffed against and the parse and format results for its files. Keep the claim exactly as wide as that evidence.

- Say plainly what only CI or the user's machine can still prove, and what result you are waiting for. A pushed batch is not a passing batch.

- Report every fix with its cause, whether the same class happened before, and then how it recurred or how it will be prevented. Sweep the repo for the same class before reporting, and say what the sweep covered, so the user is not left asking for the cause or finding the sibling instance one report at a time.

## Available connectors

- [GitHub repository creation, acting account and write approval](~/workspace/custom-connectors/custom.github_repo_creation/CONNECTOR.md) for handing off a new repository, verifying the acting login on a rejected write, and the approval limits on GitHub writes.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Download the pinned dependency source and grep its definitions when the reference docs and the lockfile version disagree. The source that compiles is the authority.

- Keep a small isolated compile harness for code that cannot build in its real tree yet, so type and borrow errors surface locally instead of one CI round at a time.

- Write the knock-on list into the batch notes before editing, so the check survives a context switch between writing and pushing.
