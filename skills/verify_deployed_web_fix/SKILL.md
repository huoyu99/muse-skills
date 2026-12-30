# Verify a deployed web fix

## Map what the change touches

- List every copy the user can open before you edit, such as a Space, a local file, a deployed site, a subpath of another site and a shared link. Update each copy the user uses within the scope they authorized, and say plainly which copy still holds the old version when a copy is left unupdated.

- Trace the entries and branches the change touches, including default and fallback render branches, every tab and entry point, page versus modal layers, return paths and saved state from older versions. A change to one screen often breaks the screen that shares its branch.

- Enumerate the similar scenes that share the template, component or text pattern you are changing, and apply or check the change in each one within the scope the user authorized. Name any similar scene you deliberately left unchanged, so one fixed dialog does not hide the same fault in its siblings.

- Check the conditions that can silently disable the behavior, such as a reduced motion setting, a library loaded from a CDN, a camera or device permission, and a narrow phone viewport. Give a library a local or fallback source when its failure leaves the feature dead.

## Test before deploying

- Run the basic functions locally before you deploy. Open the page, reach the main screen, open each tab or page the change touches, return from each one, and complete the primary action once.

- Read the console for errors during that run. A page that renders while throwing errors is not passing.

- Exercise the changed behavior itself, not only its presence. Sample an animation at two moments to see it move, click the control that was reported broken, and confirm the result the user asked for appears.

- Read the rendered visible text of every control, option and label the change touches, and confirm each one shows its intended words. An element existing in the page is not a pass, since malformed markup can swallow a button label into a tag and leave an empty button that still clicks.

- Scan the touched screens and dialogs for empty buttons, blank list rows and bullet-only lines before deploying. Filter empty entries out of assembled result and log panels, then recheck the panel with real content in it.

## Verify the live copy

- Open the exact live address the user will open after deploying, and wait out propagation before judging it. An HTTP 200 and a correct title prove the page loads, not that the fix works.

- Confirm the live copy carries the new version, through a version marker, changed content or a cache bypassed fetch. When the user shows the old behavior in a screenshot, compare that marker before blaming their cache.

- Repeat the basic function run on the live copy, including the neighboring screens the change could affect and the visible text and empty control scan. Report the fix as done only after the live behavior matches what the user asked for.

- Say what you could not test, such as a real camera, a gesture or the user's device settings, and leave that part labeled untested. Never let an untested part ride along inside a claim that the whole fix is done.

- Close the pages you opened for the task once the result is extracted, unless the user asked to keep one open. Do not leave test pages sitting in the user's browser.

## Regenerate a code or image the user must scan

- Give every regenerated QR code, login code image or similar scan target a unique filename with a timestamp or random suffix, and delete the superseded images before sending the new one. Reusing the same filename lets the chat client serve the cached earlier image, so the user scans an expired code while the server still shows the new one waiting.

- State the generation time and the expiry window with the image, and check the server side state before calling a code expired. A user report of expired plus a server state of waiting points at a stale image reaching them, so regenerate under a new name instead of resending the same file.

- Confirm the scan or login actually completed on the service side before reporting the channel restored, and remove the code images once it has. A delivered image is not a completed login.

## Measure observable state before saying it cannot be found

- When documentation, local configuration and settings lists do not expose a value, measure what the running thing observably does before reporting it unfindable. A browser exit that shows no configuration still reveals its public address, place, operator and timezone through an IP lookup page opened in that browser, and a service with no documented status still shows its state when exercised.

- Report the measured fields as a snapshot of that session, with the time and route measured, and separate them from configuration that stays unexposed. Another session measuring different values does not contradict the snapshot, and an unmeasured guess about fixed values is not a finding.

## Report the result

- Name what you tested, where you tested it and which version is live. Keep the claim exactly as wide as the test that supports it.

- When the live copy still shows the old behavior, say so and keep working. A local pass, a successful push and a deployed file are progress, not the result.

## Available connectors

- [GitHub repository creation](~/workspace/custom-connectors/custom.github_repo_creation/CONNECTOR.md) for handing off a new repository when a page needs one before it can be deployed.

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Add a visible version marker that increments with each change, so the user and you can tell at a glance whether a screenshot shows the new build.

- Keep a small repeatable smoke script for the basic functions, so each update runs the same checks instead of relying on memory.

- Compare screenshots before and after a layout change at the viewport the user plays on, since overflow and layering faults hide at desktop widths.
