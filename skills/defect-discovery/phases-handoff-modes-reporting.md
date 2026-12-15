# Phase, Handoff, Mode, and Reporting Detail

Detail for `PROCEDURE.md`, which states the phase boundaries, handoff package, modes, and reporting format. This file holds the companion-document section references and the expansions the main document abbreviates. Open it when fixing phase boundaries for a fix program, assembling the handoff, or writing the report.

## Phase definitions: section references and additions

- **Phase 1 — Derivation.** Discovery is placed here, not in the final check: a safeguard that exists only as "the final check will catch it" leaves the program dependent on defects being reported from outside.
- **Phase 2 — Preparation** (companion §§2.1–2.5: enumerated population, material specification, contract-dependency check, design gate, pass definition). A proposal lacking any of these is unfinished and does not enter Phase 3. Judgment items collected here cover all remaining phases.
- **Phase 3 — Fixing** runs under phase separation (companion §3.1) and production discipline (§3.2).
- **Phase 4 — Final check** population is generated from the target's structure (companion §4.1), differential equivalence is the core leg (§4.3), with an adversarial pass (§4.4) and a pre-closure attack step (§4.5). Its pass definition was fixed in Phase 2 or is regenerated from the structure.
- The phase boundaries in `PROCEDURE.md` are observed by both documents; that document specifies Phase 1, the companion Phases 2–4.

## Mode 2 shape axis

The shape axis judges whether a finding touches the design principle "the system is built to recover, not to stop".

## Reporting format: fix-program records expanded

- (g) Phase record: the population as fixed in Phase 2 (both count classes), material requests raised and supplied, judgment items and their dispositions.
- (h) Final-check census record: frames generated, cell totals, cells judged, unjudged cells listed, pre-closure attack outcome.
- (i) Convergence record: findings classified as new dimension / new form / closure per group; introductions reported with denominators and origin axes.
- (j) The fixed point against which convergence was judged, and every scope change admitted against it.
- The loop's own records — phase record, final-check census record, convergence record, fixed point — are reported in this shared format.
