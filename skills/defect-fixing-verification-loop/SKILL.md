---
name: defect-fixing-verification-loop
description: Defect fixing and verification loop (Phases 2-4 preparation, fixing, final check). Use after defect-discovery produces a defect population, or when yu asks to fix a batch of known defects with verification. Freezes population/materials/pass definition before fixing, then verifies the frozen candidate as a whole.
---

# Defect Fixing and Verification Loop (Phases 2-4)

Full procedure: read `PROCEDURE.md` in this folder before starting and follow
it. Source: Chisiki1/muse-agent-operations-kit (MIT, LICENSE in this folder),
installed 2026-12-14 at yu's choice; the full operations kit was recorded
only, not adopted.

## Local rules (yu)

- Report to yu in plain concise Chinese with evidence of what was tested.
- Judgment items for yu are batched in Phase 2, not dripped out mid-fix.
- A defect discovered mid-fix means enumeration failed: register it and
  re-fix the list per the procedure instead of silently appending.
- Verify on the live/deployed copy yu will open, not only locally
  (see verify_deployed_web_fix skill).
- Deleting yu's data or other destructive steps still need yu's confirmation
  first, whatever the procedure says.
