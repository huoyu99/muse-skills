# Phase 2 Preparation — Detail

Open this file at the start of Phase 2, with `PROCEDURE.md`. It holds the
sub-conditions behind §2.1–§2.5 of the procedure.

## 2.1 Population: evidence, behavioral class, numbering, proof items

- Evidence link kinds: a failing reproduction test or record file, a real
  code location with a quoted span, a production log timestamp, or a
  measurement result. No link → unconfirmed pool, excluded from design work,
  implementation, and all body counts. Counts are always reported in two
  classes — evidence-linked items and the unconfirmed pool — and the judged
  total is stated as a mechanical match between the two classes and the
  list body.
- Collate every recheck against the source audit records and the real code
  or evidence artifacts, never against derived design documents or earlier
  summaries of the list. A root-cause column is a claim needing the same
  evidence link; leave the mechanism unnamed when the evidence shows only
  the symptom.
- Behavioral defects are a separate population class, defined by an
  observable quantity rather than a code location (lag growth, stalls,
  whether progress advances at all). Build it from an inventory of the
  system's observable quantities in real records — progress cursors, lag
  fields, counters, timestamps — one candidate item per quantity whose
  healthy behavior the main purpose requires, acceptance stated as a
  measurement on the final form. A defect that never takes item shape cannot
  be caught by count reconciliation, so close the population only after each
  quantity is itemized or explicitly ruled out with its reason.
- Item numbers stay stable for the life of the program; every list change is
  a diff; never regenerate or renumber the whole list from a previous
  summary. When an earlier version used different numbering, sweep for
  dropped items by comparing old and new lists mechanically and restore any
  dropped item with its provenance and old number recorded.
- An item framed as a property or proof obligation carries two mandatory
  fields beside its acceptance criterion: the diagnosis work (identify the
  mechanism, from real records and real code) and the change (what will be
  modified, or an explicit "no change" with the reason). No diagnosis and
  no change means unstarted, however far proof arrangements have progressed;
  say so in milestone reports and stage rulings. An acceptance criterion
  over an observable quantity must separate the quantity's normal shape from
  its pathological one; a criterion written from the pathological window
  alone misjudges both ways. At any stage ruling, judgment materials for
  the main purpose's central items include the actual change for each; a
  central item with no change is named and priced in.

## 2.2 Material specification

A proposal is complete only when it fixes, at proposal time, the materials
verification will need: inputs and states fixtures must present, observable
quantities they must expose, execution range drivers must cover. Without a
material specification the proposal is unfinished, however complete its
design reads. A material shortage during execution is neither a stop nor an
improvisation: raise a named material request — which material, in which
form, for which judgment — supplied in one batch, and resume from the
request. Verification designed after the materials exist discovers its
shortages at the final check; specifying materials with the proposal finds
them while they can still be supplied.

## 2.3 Contract-dependency check

A fix that changes a gate, a proof condition, or a coverage judgment changes
a contract between components. Enumerate the evidence flows: which component
demands which evidence (a record, a state, a value, a proof of completion)
and which supplies it. Absence of cycles is a completion condition: a
component that can only obtain its required evidence from a component waiting
for the first component's output is a deadlock built into the design, found
here by enumeration, not in operation. Keep two proofs distinct: attribution
(a piece of evidence's origin can be explained) does not establish
composition (the assembled state is safe). When a fix restates a purpose
into acceptance conditions, check for weakening: conditions weaker than the
purpose they replace are surfaced as an explicit judgment item before the
final judgment, not absorbed silently into the criteria.

## 2.4 Design gate: frozen counterexample checklist

Maintain every reproduced defect, every refuted affirmation, and every
escaped defect analyzed afterward as one frozen regression checklist. A new
design passes only by addressing every item in writing at the document
stage, before verification: for each counterexample, why its shape cannot
occur, or how it is handled. Verification then runs as one pass — the full
checklist re-executed plus a coverage confirmation — not incremental patches
against the most recently pointed-out counterexample; resubmitting with a
patch for the named counterexample alone is not a gate pass. If a gate
failure shows the frame of the approach itself is wrong (population generated
from the wrong source, fixed point missing, dimension space unbounded), do
not accumulate rounds against it: adjudicate a restructuring at that point.

Every reproducible confirmed defect also enters the permanent regression set
as a test red on the defective version and green on the fixed version,
re-run before and after later fixes and in full at candidate freeze. A defect
that cannot be reproduced keeps a stated reason in place of a test.

## 2.5 Pass definition: no home-made gates

The pass definition — program, phase, final check — is derived from the main
purpose and fixed in Phase 2. A gate that cannot be derived from the main
purpose does not enter it, however prudent it looks: a self-invented gate (a
soak duration, a waiting period, a count threshold with no derivation)
consumes the program's time exactly like a real gate and certifies nothing
the purpose requires. Derive every new number a fix or gate introduces from
the structure of the problem or a measurement of the real artifact, and place
no fixed value on a recovery, stop, or diagnostic route. When a judgment
depends on a quantity that varies widely with the environment, do not use a
measured value of that quantity as a fixed cutoff. Removing a condition later
found not derivable from the purpose is a preparation correction, recorded as
such — not a lowering of the standard.
