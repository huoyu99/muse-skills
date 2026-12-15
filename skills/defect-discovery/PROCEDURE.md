# Defect Discovery: A Systematic Procedure

Produce the defect population: evidence-linked findings plus an explicit statement of what was not covered, in a form a fix program can act on. This is Phase 1, **derivation**, of four phases — derivation, preparation, fixing, final check. Phases 2–4 are in the companion *Defect Fixing and Verification Loop*, beginning at the handoff below; shared terms — population, defect class, evidence, finding — carry the meanings used here, canonical for the companion. Phases are separated because most failures are leaks between them: discovery during fixing, verification defined by the fixer's framing, a final-check population drawn from the change list instead of the target's structure.

Separate from security auditing (CWE classes), this targets general classes: state transitions, races, persistence, numerics, unbounded growth, idempotency, and the like. Its core comes from production audits, an empirical survey of discovery methods, and measured multi-round fix-program failures.

Two modes govern the audit work: Mode 1 (diff review) and Mode 2 (full-codebase inspection). Declare the mode when starting; Steps 0–7 and the reporting format apply in both. Execution detail lives in the detail files at the end — open the named file when you reach that step.

## When to use

- On any request for a code audit, full audit, latent-defect check, or a program to fix a set of defects, regardless of scale.
- Static close reading finds only classes that "can be traced by reading"; production problems (state transitions, timing races) came from outside that coverage, and method overlap is small (Project Zero: 25% between agent auditing and fuzzing). Combine methods; state which were not used.
- Reading yield skews by defect type and rarely reaches deep defects (Microsoft: ~14% of review comments touched defects; binding constraints were understanding and familiarity). A passing audit is not evidence that no deep defects exist; assign deep detection to dynamic verification (Step 5) and invariants (Step 6), and say so.

## The four phases: definitions and boundaries

Companion section references and additions are in `phases-handoff-modes-reporting.md`. The operative boundaries:

- **Phase 1 — Derivation** owns everything that finds defects: Steps 0–7, continuous intake of external reports, and the diagnosticity track (§1.6). Every external report is collated against the current population on arrival; one matching nothing is a derivation failure to analyze, not merely a new item. Derivation ends at the defect definition gate (§1.5).
- **Phase 2 — Preparation** fixes, before any fix: enumerated population, material specification of each proposal, contract-dependency check, design gate with frozen counterexample checklist, pass definition. All requester judgment items are batched here; one surfacing after Phase 3 starts is a preparation defect.
- **Phase 3 — Fixing** is not discovery. A mid-fix discovery proves enumeration failed: return to Phase 1/2, re-enumerate, re-fix the list, then resume. Metric: mid-fix discoveries after the list was fixed; target zero; each is an enumeration defect, not progress.
- **Phase 4 — Final check** verifies the frozen candidate whole, population generated from the target's structure, differential equivalence as core leg, adversarial pass at missing frames, pre-closure attack. It never inherits the fixer's framing, population, oracles, or pass definition.
- Boundaries for all phases: a phase's population is defined by its own generation rule, never the triggering event; track splitting is division of labor, never exclusion; no phase certifies its own output with evidence from the same phase and framing (the evaluator builds expected results from requirements and reference behavior before reading the implementer's conclusions).

## Phase 1 — Derivation

0. **Tracing behavior (main axis).** First pass reads every changed line for understanding, tracing forward through connections to unchanged code: how the assembled system's behavior changes, what stops or stalls permanently if which input never arrives, what the core function (what must always keep advancing) now depends on. Defects are properties of "change × unchanged code", invisible to line-level classification. The class matrix (Step 2) is an auxiliary sweep after this axis, never the definition of coverage; an inspection without this axis is an extraction check and must be named as such, not a full-codebase inspection.
   Before reading, write an expectation model (purpose, behavior before, behavior expected after, acceptable divergence) from specification, contracts, and pre-change behavior — not from how well-typed the surface looks — and read against it. Record understanding scope per range (Full / Focused / Partial / Shallow); Shallow (relying on tests passing or others' confirmation) folds into the unverified range.
   For release-scale diffs, a fresh context does the first pass before the owner's check, and the owner adjudicates. Independence and familiarity are separate and both required: an unfamiliar reviewer first delivers a confirmed comprehension summary (structure, core functions, normal behavior); the ledger caveats that such a pass yields only "obvious defects".
   Population is the entire diff; the trigger decides only the first question. Record included/excluded and why; excluded ranges make the inspection limited in coverage.
   Affirmations ("as intended", "correct", "no impact") require passing the questions in `reading-discipline.md` — open it before the first pass. It covers the affirmation endpoint (concrete counterexample excluded by a code guarantee), boundary round trips, failure directions, observation-to-action gaps, irreversibility, artifact acceptance, future-execution mechanisms, termination/late arrivals, test changes, propagating the finding question to same-structure locations, and the supplements fixing affirmation units, verification records, ledgers, and reading order. Background: on the same diff, readers who read the points still missed about half the confirmed defects, mostly "read it and concluded no problem" or closing a point after finding a different defect there.

1. **Mechanical enumeration (auxiliary sweep).** Build the population by grep/AST enumeration of target files, modules, and candidate locations per defect class (exception handling, retries, state writes, numerics, unbounded growth, time dependence…), keeping actual output in the ledger. Close reading interprets candidates; it never substitutes for enumeration, and a huge file is covered by enumeration → per-candidate reading, not an "extraction reading" caveat. Adjudicators mark candidates useful/noise and revise or retire noisy patterns. Enumeration is a lower bound: absence from it is not evidence of absence; state in one ledger line the range it may miss (false negatives). Reading-discipline question targets and premise extraction (§1.7) are enumerated here too, each target receiving a disposition under a form gate — target list and required evidence forms are in `enumeration-tracks-dynamic.md`. The audit is incomplete while any target lacks a disposition.

2. **Defect-class matrix.** Fix classes in advance, at minimum: waits/retries with no exit; swallowed exceptions and mixed heterogeneous failures; missing configuration-range validation (missing keys, negative, NaN, type mismatch); unbounded growth; numeric instability (float ordering, repr dependence, rounding); missing idempotency / double-application windows; persistence consistency (atomic writes, fsync, restore integrity); undefined state×event cells; freshness/time dependence and mixing still-forming data; display vs actual state divergence; semantic collision with existing contracts (old-version replication or a conversion layer moving acceptance boundaries — enumerate overlapping pins and decide precedence at design time, since old semantics mix designed and incidental contracts).
   Use each item as a scenario question ("construct one execution where this holds here") with an assigned owner, not a checklist; adapt items from your own defect history, not transplanted lists. The matrix, like every frame/viewpoint, is a prioritization index, not coverage: completeness is counted over premises (§1.7) — total extracted, disposed, undisposed list — never frame cells examined.

3. **Tracks and parallel execution.** Split by area (main body / integration / operational), each track receiving its enumeration input and one viewpoint (user / operator / attacker / future changer / downstream user); duplicated viewpoints are overlapping coverage even across different areas. Release-scale: independent passes over the same population, union of findings, then skeptical re-review of affirmative dispositions. Union rules, skeptic standard, readiness condition, and chunk cutting (60–90 minutes, at dependency closures) are in `enumeration-tracks-dynamic.md`.

4. **Reconciliation.** For major findings the adjudicating side reads back the real code. Production anomalies get a separate track identifying their structural cause.

5. **Dynamic verification.** Where an isolated environment exists, run abnormal inputs (corrupted state, abnormal configuration, missing-piece combinations) and reordered event sequences. Dispositions settleable dynamically — evaluability at type boundaries, mandatory-operation premises by fault injection, old artifacts through the new reader, recovery reachability over normal cycles — cannot close on static reading alone; mandatory trials and closing standards are in `enumeration-tracks-dynamic.md`. What cannot be tried stays unverified with the reason; not-performed is stated explicitly. Oracles are mechanical signals (conservation laws, consistency checks, attestation agreement); record reading-estimated and run-demonstrated findings distinctly. Report effect as unique defects confirmed with reproduction procedures, not coverage/execution/crash counts; coverage figures are "reference values for the reached range; not evidence of defect discovery".

6. **Invariants.** Enumerate relations that must not break (conservation, idempotency, monotonicity, upper bounds) as audit viewpoints; keep them in the ledger as candidates for change-time verification and runtime monitoring.

7. **Register anomalies on the spot.** Classification or attribution to an existing item is never a precondition for registering an observed anomaly; register the observed fact first, classify and deduplicate after. "Covered by an existing item" requires showing that item's description includes this place and failure shape. Registration goes to the awaiting-identification register unless the mechanism is already established: recording is immediate, counting as a defect waits for the gate (§1.5). Neither substitutes for the other.

### 1.5 Candidate gating

Derivation ends by deciding which findings become fix items; the defect definition gate applies first. Full rules — identification targets the defect not the event, missing material in two classes, reading the linked existing fix before promoting, combination evaluation, promotion/combination checks at birth — are in `gating-diagnosticity-premises.md`; open it before promoting any finding.

- **Defect definition gate.** A finding counts as a defect and enters preparation only when both hold: (1) root cause established as a mechanism — identified in real code, stated as occurrence conditions and the path producing the behavior, confirmed by offline reproduction exercising it; and (2) fix direction decided at mechanism level, including an explicit decision that a change elsewhere closes it. Meeting one or neither: not in the population, not counted, not in preparation.
- **Awaiting identification.** Non-gated findings sit in this separate register — distinct from the population and from the unconfirmed pool (items lacking an evidence link; this register's evidence may be complete, its mechanism unestablished). It is a working surface with scheduled identification work; entries leave only by passing the gate or by closure via mechanism refutation, corrected contract interpretation, or specification-permitted grounds. Small impact never closes an entry.

### 1.6 Diagnosticity inventory track

Independent track inside derivation, parallel with fixing: for every node of the final check's population frames (mechanisms by which the system can stop, and the companion's §4.1 wait-dependency graph), can the cause be read directly from the system's own records when it fails in operation? Where not, add load-free recording (cost not growing with operation, naming the missing input or waiting condition) permanently in the shipped product, not as a one-off diagnostic. Complete when every node is readable / partially readable / unreadable and every unreadable node has its recording or a stated reason. An unreadable failure is discovered late, from outside, or not at all.

### 1.7 Premise-based derivation

Do not rely on attention to notice assumptions. Mechanically extract the premises code places on environment and counterparties — fixed values; bounded retention; wait/release conditions; exception exits and dispositions; return classification of external calls; boundedness of diagnostic emission — alongside Step 0 tracing and the Step 2 matrix. Extraction bookkeeping (including extracted-and-empty classes) is in `gating-diagnosticity-premises.md`.

For each premise, answer the fixed grammar: (i) what is assumed, as a proposition about environment/counterparty, not a code description; (ii) where guaranteed — construction, contract, operational condition, or nowhere; (iii) one concrete execution violating it, traced through the assembled system; (iv) if that diverges from contract/expectation, register a finding (Step 7; counting follows §1.5). "Nowhere" plus a diverging execution is a finding, not a caveat.

Every premise gets a disposition: finding registered, affirmation with verification record, or explicit undisposed with reason. Completeness is stated only as premises extracted / disposed / undisposed list; frames and matrix merely order the work. No premise count, no complete coverage statement — however many locations were read.

## Handoff to the fixing and verification loop

One package to Phase 2; missing any element, the receiver returns it rather than repairing it in the loop:

- Enumerated population, evidence-linked (reproduction/record, quoted code span, log timestamp, or measurement); items without evidence in the separate unconfirmed pool, excluded from body counts; counts in both classes.
- Candidate-gate records: existing-fix check result and promotion/combination record (demonstrated / closed by measurement / unconfirmed) per promoted item.
- Awaiting-identification register with evidence, identification state, and missing material in two classes; excluded from population and body counts, reported as its own class.
- Coverage statement: methods and ranges, methods not used with reasons, unverified range and what closes it, population definition record, premise completeness (§1.7).
- Diagnosticity inventory: every node classified, recording added or reason stated.

The loop's phase, census, convergence, and fixed-point records use the reporting format below, shared by both documents.

## Modes

**Mode 1 (diff review)** runs in Phase 1 and again in Phase 4 on the frozen candidate's diff. Population is the entire diff; a changed line plus behavior change in connected unchanged code is one inspection unit. Judge regression vs latent by baseline reconciliation, not impression: holds before the change = latent (including surfaced/amplified), otherwise regression. Blocking: (a) converting environment/counterparty-derived computation (true UTC, server clock, specification digits/units) into fixed-premise form — sent back as degradation, a comment premise is no excuse; (b) new environment/counterparty premises (time zones, offsets, naming, locale/encoding, OS conventions) unless removed or declared and verified against a recipient-defined population (user environments × counterparty variation); production-environment verification alone is unverified. Principle: derive numbers from structure or measurement, do not operate on fixed values.

**Mode 2 (full-codebase inspection)** population is the entire codebase; never narrow by whether changes exist. Main axis: longitudinal tracing of core behavior end to end plus area sweeps, invariants (Step 6) central, dynamic abnormal-input verification (Step 5) weighted heavier than Mode 1. Classify by severity and reachability, stating conditions for condition-dependent findings. Separately, the shape axis: a live-path finding where (i) one anomaly propagates to whole-system stop/stall/termination, (ii) a non-core process failure stops the core, or (iii) unverified accounting/state is treated as settled is blocking regardless of severity and in scope by default in a fix program; judgment is raised only for exceptions (not implementing, deferring). Do not merge shape into "medium, therefore candidate". Ordering by change size, spread, novelty, or past defect density is allowed only when the population exceeds one audit's capacity; it never excludes, the allocation and its features are recorded, and old past data is flagged as old.

## Reporting format

Fix-program records are expanded in `phases-handoff-modes-reporting.md`. Always include, beyond findings with severities: (a) methods used and coverage ranges — for diffs, whether the first pass was behavior tracing or a class extraction sweep (the latter named an extraction check, with its class list); (b) methods not used and why; (c) static-estimated vs dynamically demonstrated findings; (d) unverified range and what closes it; (e) understanding scope per range, Shallow folded into unverified; (f) functional vs evolvability defect tallies, not coverage by total count. For a fix program add: (g) phase record, (h) final-check census record, (i) convergence record, (j) fixed point and admitted scope changes.

- Read any completion record back through its final line before claiming completeness — long records can be silently truncated, leaving a tail claiming coverage the file lacks. Report byte count and tail content; a missing tail is unfinished work.
- Report the awaiting-identification register beside the findings (count, missing material by class, entries passed/closed since last report), never merged with findings, unconfirmed pool, or unverified range — four different states, four counts.
- State derivation completeness over premises (§1.7), never frame cells, locations read, or matrix items.
- Do not assert speculation as fact or round an unverified range into "no problem".
- Keep results in a ledger in the target workspace (`code-audit-YYYYMMDD/` or the like); register shortcomings of your own proceeding in the operations improvement record.

## Detail Files

- `~/workspace/custom-skills/defect-discovery/reading-discipline.md` — Step 0 in full, both supplements, ledgers, reading order. Open with `muse.read` before the main-axis pass and while affirming.
- `~/workspace/custom-skills/defect-discovery/enumeration-tracks-dynamic.md` — Steps 1, 3, 5 in full: form gate, pass union, skeptical re-review, mandatory dynamic trials. Open with `muse.read` when enumerating, assigning tracks, or closing targets.
- `~/workspace/custom-skills/defect-discovery/gating-diagnosticity-premises.md` — §1.5 identification/promotion checks and §1.7 premise classes. Open with `muse.read` before promoting findings or extracting premises.
- `~/workspace/custom-skills/defect-discovery/phases-handoff-modes-reporting.md` — companion section references and expanded fix-program reporting records. Open with `muse.read` for phase boundaries or writing the report.
