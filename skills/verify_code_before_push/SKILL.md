# Verify code before pushing

## Check external API signatures from the pinned source

- Read the exact definition of every external call you write or touch, from the source or reference docs of the version the lockfile pins. Examples, blog snippets and memory of an older version do not establish a signature.

- Check each parameter in full before writing the call, covering its type, whether it is passed by value or by reference, ownership and lifetime, and the return type. A call with one parameter checked and the rest guessed fails one parameter per CI round.

- Confirm every enum variant, field and constant you name exists in that version. A plausible variant name is a guess until the definition shows it.

- Recheck the whole call site after any fix to it, and every sibling call into the same API. A repair written from the same unchecked assumption can introduce the next error on the same line.

## Trace the knock-on points of a shared change

- List every place a protocol message, enum, struct field or default is mirrored before you push, covering roundtrip and serialization test entries, every constructor, exhaustive matches and destructuring sites.

- Search other languages and config in the repo for hardcoded copies of the value you changed, such as a protocol version number, a default style name or a feature flag. A change that compiles in one language can silently desync the other.

- Check tests that assert the old default and documentation links whose targets must be in scope. Both fail gates that a compile check never reaches.

- Regenerate lockfiles with the package manager instead of merging them by hand, then read what the regeneration upgraded. A silent patch upgrade can deprecate an API another gate then rejects.

## Enumerate the gates before the first push

- Read the CI configuration and list every gate the batch must pass, such as formatting with the project config, lint, license or dependency checks, documentation builds, tests and each platform job. Run locally every gate you can, in the project configuration rather than tool defaults.

- Name the parts you cannot build or run locally, such as another platform target or a tree you may only read. Static checks on those parts are progress, and the report keeps them labeled uncompiled until CI or the user's machine proves them.

- Fix the whole class before pushing again. When CI reports one instance, search the batch for every instance of the same pattern and check them all, so the next round is not spent on the sibling you already knew about.

- Classify each new failure against the previous ones before fixing it, and say whether it is the same class or a new one. A repeat of the same class means the earlier check was incomplete, and the fix widens to every site that check should have covered.

## Deliver a package the user must compile

- Diff every staged file against the latest verified baseline and the newest version from earlier batches before packaging. Treat every deleted or reverted line as suspect until you can name it as an intended change in this batch, because a stale staging copy silently undoes fixes that already passed.

- Build one cumulative package from the last verified baseline, taking the newest version of each file and hash checking the result. One overlay the user applies once replaces a stack of batch packages applied in order, which is where wrong versions creep in.

- Syntax check the exact package you are about to send, personally, file by file, after extracting it. A parse check such as `rustfmt --edition 2024 --config skip_children=true --emit stdout` on each source file catches bracket and grammar errors a logic review never sees, and a package that fails it does not go out.

- Keep syntax and formatting claims apart. Report parse results as measured, and claim unified formatting only when every file passes the check under the project configuration, since tool defaults and project config can disagree.

- Write syntax checking into every review or detection brief by name, and state what a review did not cover when you report it. Forwarding a package another agent assembled does not transfer the check, and a review scoped to logic leaves the syntax gate owned by nobody.

- Write the tests before the code for state machine, gating and timeout changes, and settle any test that disagrees with the intended behavior before delivery. These paths fail on the user's machine in ways static reading does not reach.

## Report the result

- Name what was checked, against which pinned version, and which gates actually ran. For a delivered package, name the baseline it was diffed against and the syntax parse result for its files. Keep the claim exactly as wide as that evidence.

- Say plainly what only CI or the user's machine can still prove, and what result you are waiting for. A pushed batch is not a passing batch.

## Available connectors

- [GitHub repository creation, acting account and write approval](~/workspace/custom-connectors/custom.github_repo_creation/CONNECTOR.md) for handing off a new repository, verifying the acting login on a rejected write, and the approval limits on GitHub writes.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Download the pinned dependency source and grep its definitions when the reference docs and the lockfile version disagree. The source that compiles is the authority.

- Keep a small isolated compile harness for code that cannot build in its real tree yet, so type and borrow errors surface locally instead of one CI round at a time.

- Write the knock-on list into the batch notes before editing, so the check survives a context switch between writing and pushing.
