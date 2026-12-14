# Clean up a new API account

## Inventory every key the signup created

- Apply this correction alongside the base custom connector skill whenever you register a new account for the user, create its first API key, or replace a key during setup.

- List every key on the account once the intended key is saved and verified, not only the one you created. Signup and onboarding flows often auto-create extra keys, such as unnamed, default or playground keys, and a second key created to work around a copy failure leaves the first one live.

- Identify the key in use by its name and masked tail only. Never copy a full key into chat, a file or a report while sorting out which keys are spare.

- Treat every live key that is not in use as extra exposure to raise with the user in the same report that claims setup is done. Do not let the cleanup surface later as a surprise correction.

## Close the secret display and prove it

- Close any one-time key dialog and the pages opened for registration once the key is saved in secure storage and a real call has verified it. A dialog showing a full key stays sensitive until it is actually dismissed.

- Verify the dialog and pages are closed before saying they are closed. A finished browser task is not proof that a modal in the user's browser went away.

- Say plainly when a page or dialog could not be closed, and what is still showing, instead of reporting a clean finish.

## Revoke spares only with approval, then re-verify

- Ask before revoking or deleting a spare key, naming it by name and masked tail and confirming the key in use stays untouched. Revoking is a deletion, even when the key looks unused.

- Inventory the account again during cleanup. A key list read earlier can miss an onboarding key, so confirm the full list before and after revoking.

- Run a harmless real call with the key in use after cleanup, and report the result. Cleanup is done only when the spare keys are revoked or deleted, the intended key still works, and the secret dialogs and registration pages are verified closed.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Prefer reusing an existing verified key over creating another one when a copy step fails, and when a replacement is unavoidable, revoke the replaced key in the same session with the user's approval.
