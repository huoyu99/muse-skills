# Phase 4 Final Check — Detail

Open this file at the start of Phase 4, with `PROCEDURE.md`. It holds the
frames, census, verification legs, convergence measurement, and
unadjudicated-failure procedure behind §4.1–§4.7.

## 4.1 Population derived from the target's structure

Do not build the population from the accumulation of past evidence — the
change list, the incident history, the fixer's declaration. That population
contains, by construction, only shapes that have already failed once, and
each round's escapes are born outside it. Derive the population mechanically
from the target's structure: the state space and the dependency graph of its
gates. Standing frames:

- **States × exits**: every state of each state machine, crossed with whether
  an exit (a transition out, a termination, a recovery path) exists and is
  reachable from it. A state with no exit, or an exit no path reaches, is a
  cell to dispose, not a curiosity.
- **The wait-dependency graph**: what waits for what, enumerated in full.
  Every cycle is a cell; for each, name the mechanism that breaks it and
  demonstrate dynamically that the mechanism actually fires and releases the
  wait — a named mechanism never observed firing does not dispose the cell.
  This replaces drawing the acceptance population from "the change set plus
  past incidents": the population of acceptance is the full enumeration of
  the mechanisms by which the system can stop, together with the full cycle
  count of the wait graph.
- **The deployment surface × the canonical source**: every file of the
  deployed form, collated against its canonical source, including duplicated
  copies of the same derivation.
- **Diagnostic emission points × information loss**: every point where the
  system emits a diagnostic record, crossed with whether the record
  preserves the information needed to identify the cause (which input was
  missing, which condition was waited on). Fed by the diagnosticity
  inventory track (§1.6 of *Defect Discovery*).
- **Cross-component identifiers × defensive handling**: every read of an
  identifier that crosses a component boundary, crossed with whether the
  reading side treats the value defensively (absence, deformation, reuse) or
  trusts it.

## 4.2 The frame census

Before any cell is judged, run the frame census: for each applicable frame,
generate its population mechanically and record the cell total. The census
is a mandatory step, not a preliminary. If even one applicable frame has not
been generated, the pass is withheld — the check does not proceed to judgment
on a partial census, because a judgment over an ungenerated frame is
indistinguishable, in the record, from a judgment over an empty one. The
frames above are the standing set; a target may retire a frame only with a
recorded reason (no state machine, no cross-component identifiers, and so
on), and may add frames from its own structure. Record for the census as a
whole: frames generated, cell totals, cells judged, and the list of cells
not judged — completeness is stated as these numbers, not as an impression.

## 4.3 Differential equivalence as the core verification leg

Do not measure verification progress by the number of defects found; a rising
find count is compatible with a verification merely re-sampling the same
region. Place differential equivalence at the core: run the same inputs
through the reference version and the candidate, compare the whole observable
trajectory, and take zero deviation across the covered domain as the pass.
Build the coverage population mechanically — the changed functions, states,
and branches, enumerated — and state the termination condition in terms of
that coverage. Confine reading-based inspection to surfaces that cannot be
driven mechanically, and keep whatever remains unverified as named, explicit
residue.

Differential equivalence is separate from backtesting and the permanent
regression set: those answer "did the known defects stay fixed", while this
leg answers "does the candidate behave identically to the reference wherever
the fix did not intend a difference" — every difference it surfaces is
classified as intended (traced to a fix item) or unintended (a finding).
Where the reference cannot serve as oracle (behavior with no counterpart
there, or the reference shares the defect), use metamorphic relations
confirmed against the specification as the leg's complement, and mark those
regions explicitly rather than letting them fall out of the population.

A new detection leg earns gate status only after a backtest on known
defects: run it against the frozen defective and fixed trees and report, per
defect, input present / path reached / difference detected / correctly
adjudicated; promote only the regions with proven capture, and record
regions never exercised as unevaluated, never as passed.

## 4.4 The adversarial pass aims at the population, not the items

The independent skeptical pass does not ask "which items are missing".
Item-level omission hunting inherits the population's frame and cannot see
past it. Its question is: "which frame is missing from this population
generation?" The skeptic receives the census (§4.2) and attacks its
generation rules: a frame not in the standing set that this target's
structure implies, a dimension along which a frame was generated too
narrowly (single actor where a second actor exists, single occurrence where a
second occurrence differs, the production environment where the recipients'
environments vary), a dependency edge class the graph extraction cannot see.

Countermeasures derived from incidents are registered only when stated at
the level of the population's frames — which frame, which generation rule,
which cell class — not in the shape of the individual incident; a
countermeasure stated as an incident shape is not a completed registration,
because it will fire only on the incident's recurrence and not on its
siblings. This pass is also where the skeptical re-review of affirmative
dispositions (Step 3 of *Defect Discovery*) is aimed: not only "is this
affirmation wrong" but "was this affirmation's target set itself generated
inside a frame that is missing".

## 4.5 The pre-closure attack step

Before the final check may close, run one independent step whose sole task
is to construct a single item outside the generated population: one state,
one wait cycle, one emission point, one identifier read, one input shape the
census did not produce. It is performed by a context that did not generate
the population, and succeeds or fails as a whole: if an outside item is
constructed, the population generation — not the item — is the defect; the
program returns to §4.1, repairs the generation rule, regenerates, and
re-judges. If no outside item can be constructed, that failure, with the
attempts recorded, is part of the closure evidence. Closure without this
step is not closure: a population never attacked from outside certifies only
its own generation rules.

## 4.6 Staged convergence, fixed point, continuous measurement

Judge convergence in stages, not as one binary. Stage 1, fix-scope closure:
the frozen objectives each carry completion evidence, the permanent
regression set is green, and the candidate carries no known unresolved major
defect. Stage 2, behavioral readiness: the differential-equivalence leg
(§4.3) reproduces on the required paths with no unexplained major
difference. Stage 3, live readiness: the operational gates pass with event
counts recorded alongside elapsed time; elapsed quiet time without the
target events is a hold, not a pass. At every stage, unexecuted,
incomparable, and undecidable results are their own recorded class and are
never summed into zero. A failure whose adjudication is outstanding belongs
to this class and follows §4.7: recorded with its evidence, work continues,
counted neither as a pass nor as a defect of the candidate until adjudication
disposes it.

A fix program converges only while its fixed point is held: the reference
behavior, the closed item list, the recorded decisions, and the core
invariants, named in one document before the rounds run. A whole-tree
population may test coverage of that fixed scope; it must not create new
scope by itself. A finding outside the fixed scope enters as a scope change
requiring an explicit decision, not as automatic work. Separate core from
tail by reachability evidence: the core is what is reachable in supported
operation and can break a core invariant; everything else is residual —
recorded with its observation point and re-judgment condition and carried to
the final decision, never silently dropped. Reclassifying a reachable core
risk as residual in order to finish is a guarantee change, not a technical
disposition.

Measure convergence continuously, not at freezes: per bundle or group,
classify every new finding as new dimension / new form within a known family
/ closure, and report the tally at every milestone. The convergence evidence
is defined in advance as a full confirmation round across all bundles with
zero new dimensions. A group whose new-finding count has not decreased over
its last two rounds, or that produces a blocking finding at a late round, is
not converging by sampling: before its next fix pass, rebuild its enumeration
as a product over the applicable dimensions (§3.3 in
`production-discipline-detail.md`) and re-scope the remaining
rounds against the enumeration's cells; if the product shows the space cannot
close within the remaining rounds, escalate at that point with the
enumeration as the material. Report introductions with denominators — per
frozen version: the opening remainder, additions, closures, reopens, and
introductions per changed bundle — with first drafts and revision passes
counted as separate introduction classes, and unknown origin counted
separately. Two raw counts never establish a plateau or an improvement.
Record every later finding on two axes: origin (pre-existing, introduced by
this fix, or unknown) and why it passed (missed by the population, path not
reached, wrong judgment criterion, or integration check gap); "found after
the fix" is not "caused by the fix".

## 4.7 Unadjudicated failures

A failure observed during the final check is not always immediately
attributable. Some belong to the candidate; others to the measurement side
(harness, fixtures, oracles, expected values), the equipment side
(environment, execution platform, measurement instruments), or the
pre-existing stock (a failure the reference version exhibits identically).
Stopping the whole check until each is adjudicated wastes the check's
remaining coverage and pressures adjudication into haste. The rule: an
unadjudicated failure never stops the work, and it is never left as a bare
"failed, cause unknown" entry either. It is provisionally classified, with
evidence, and the work continues; adjudication is performed in batches at
milestones.

**Provisional classification, with mandatory evidence.** At the moment a
failure is set aside as unadjudicated, record a provisional classification —
candidate defect / measurement-side / equipment-side / pre-existing —
together with all three evidence elements. Without all three it is not a
classification; the failure is recorded as unclassified, its own reported
state, never silently upgraded.

- **Identity collation.** What exactly failed: the candidate's identity (its
  frozen form, identified so the failing artifact can be matched
  byte-for-byte or by an equivalent mechanical identity check against the
  frozen candidate), the inputs and conditions of the failing run, and the
  identity of the harness and fixtures that produced the result. A failure
  that cannot be tied to an identified artifact is evidence about the
  measurement arrangement before it is evidence about any candidate.
- **Comparison against the reference side.** Run, or retrieve the recorded
  result of, the same check against the reference version or standing
  baseline under the same conditions. Reference exhibits it identically →
  provisionally pre-existing; only the candidate exhibits it → provisionally
  a candidate defect; appears on neither side on re-run → points first at
  measurement or equipment. The comparison result is recorded as part of the
  classification, not summarized away.
- **Re-measurement under identical conditions.** Re-run the failing check
  under conditions identical to the failing run — same artifact, same inputs,
  same environment as far as it can be reproduced — and record: reproduces
  identically / reproduces differently / does not reproduce. A failure that
  does not reproduce under identical conditions is not thereby dismissed; it
  is provisionally classified on the measurement or equipment side with the
  non-reproduction recorded, and remains in the record until adjudication.

**Standing of provisional items.** While adjudication is outstanding, the
final check proceeds over the rest of its population. A provisionally
classified failure is counted in its own class at every stage ruling (§4.6):
not summed into the candidate's failures, not into its passes, and not held
against the check's coverage. No closure is claimed over a provisional item
without naming it: the closure record lists every provisional item still
outstanding, its provisional class, and its evidence, as an explicit hold —
or closure waits for the milestone adjudication that disposes it.

**Batched adjudication at milestones.** Adjudication is performed in one
batch at each milestone, not item by item as failures arrive and not
continuously during the check. Every provisional item is adjudicated or
explicitly carried forward with its reason. Outcomes are applied
retroactively and mechanically: adjudicated candidate defect re-enters the
population as a finding and re-opens the affected cells for judgment;
measurement-side or equipment-side sends its correction to the measurement
arrangement, and every result that arrangement produced since the failure's
first occurrence is marked for re-measurement, because the same defect of
measurement may have shaped results that appeared to pass; pre-existing is
recorded against the reference side and leaves the candidate's tally
unchanged. An adjudication that overturns a provisional classification
records both the provisional and the final class; the overturn rate of
provisional classifications is itself reported at the milestone, as a measure
of the classification procedure, not hidden by the correction.
