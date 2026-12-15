# Phase 3 Fixing — Production Discipline Detail

Open this file at the start of Phase 3, with `PROCEDURE.md`. It holds the
full production rules behind §3.2–§3.3. The rules are an order of preference,
not a menu: the measured introduction rate of a fix program depends on the
shape of the fixes themselves, not only on the strength of its checks.

## Smallest change, closed end to end

Default to the smallest change that satisfies the declared property, and
close the fix within the range where the protected property holds end to
end. The unit of a fix is that range, not the reported instance; when work
is split across owners, approve the integrated version, not the parts.
Define correctness before fixing: for each bundle, state the behavior being
changed and the properties that must be preserved, in a form observable from
the normal entrances. Enumeration and test counts built on an undefined
target do not count as verification.

## New mechanisms are admitted, not assumed

Introduce a new mechanism only when the defect cannot be closed without one,
and judge necessity across items, not only per item: when several items each
appear to require a new mechanism of the same family, check whether one
mechanism serves the family before adding the second. Whether a change is a
new mechanism is judged from the diff, not self-declaration: any new
function, state, retention, path, or file, or a replacement of an existing
mechanism's method, counts. Admission requires all of:

1. An implementation record stating it is a new mechanism and why the defect
   cannot be closed without one, naming the existing paths examined and why
   each is insufficient.
2. The mechanism's own closure disposition (call, data, and shared-state
   graphs) performed in the same round.
3. A defined acceptance behavior for unanticipated states (missing records,
   partial records, corrupted values, unexpected input shapes) of "wait,
   record, or surface", with required behavior and observation point defined
   per input class at design time.
4. An adversarial pass over the new mechanism's failure and competition
   space, inside the same bundle, by a context that did not implement it
   (§3.3 below).

Count the program's mechanisms at every freeze and carry the count in the
closure evidence; a version whose mechanism count grows carries a stated
reason, because every added mechanism multiplies the interaction surface the
next round must enumerate.

## Scope, failure values, strictness, symmetry

- **Scope from the root cause's sibling forms**, not the one form a probe
  proved. Composite root cause: enumerate the missing or deformed form of
  every component and close all of them in the same fix. When a fix
  intentionally changes semantics, sweep the standing test corpus for tests
  pinning the superseded semantics and bring them into the bundle's scope
  before closing; a standing test left red because it pins behavior the
  design deliberately replaced is a test-side follow-up, dispositioned
  explicitly — never left unattributed in a suite result.
- **Failure folded into values.** Converting an exception, a read failure,
  or an unobserved state into a value (null, false, empty structure, legacy
  shape) for downstream consumption requires verifying, in the real code,
  how every consumer interprets that value when it means failure, and never
  folding failure into a value consumers cannot distinguish from a normal
  empty, absent, or unset state. Build the consumer list by mechanical
  extraction from the target code, following relays of the return value, not
  from the fixer's self-report.
- **Strictness increases carry a normal-input trial.** Pair every strictness
  increase (new validation, caps, bindings, tighter predicates) with a trial
  on real inputs proving the refusal is unreachable for normal inputs. The
  normal-input population includes legacy shapes actually present in the
  frozen tree and shapes that appear only on restart or migration, not only
  the current format; also verify no existing path (restart, migration,
  fallback, retry) bypasses or cancels the new refusal. A refusal that
  cannot be trialled stays undetermined and the fix does not close.
- **Symmetric application.** Apply a declared discipline to every face it
  covers (entries, consumers, mechanisms, file copies sharing the same
  derivation), count the faces mechanically, and do not close until declared
  and applied face counts match. Never write "applied to both entries"
  without the face list and per-face marks.

## Interface meaning, ordering, declarations, delta

- **Interface-meaning changes are standalone units.** A change to an
  interface's meaning (contract, identity, extraction conditions,
  return-value semantics) is a unit whose diff touches only that interface
  and its consumers, closing only when every consumer is verified in the
  real code to be written in the new meaning. Never make a semantic change
  as a side effect of another fix. A small change is a semantic change
  whenever it alters the values flowing on success or failure paths, however
  few lines it is.
- **Ordering changes enumerate intermediate states.** For each changed step,
  enumerate what remains (registrations, records, external effects) if
  failure occurs immediately after it, and what happens twice on retry;
  confirm invariants hold at each intermediate state. This includes the
  fix's own commit steps: a step whose in-memory commit survives a
  persistence failure either moves its commit point to after persistence
  succeeds, or rolls back that step's commit and side effects alone.
- **Declarations are introduction surfaces too.** Re-derive every
  declaration, enumeration, and summary from the final real code, never from
  memory or the previous version's text, and collate bidirectionally: each
  declaration sentence mapped to code lines; the code's exception space,
  result shapes, and reachability enumerated and checked for declaration
  coverage. Countable facts inside declarations (counts, positions, named
  sources, stated consequences) are re-derived mechanically from the real
  code, never hand-counted or transcribed from memory. Harness expected or
  target values are transcription objects in the same sense: re-derive
  mechanically from the source and collate before reuse, because an
  exploration run against a wrong expected value silently invalidates its
  conclusions.
- **The fix's own delta is a first-class population.** For each bundle,
  mechanically enumerate every new or changed function, path, flag write,
  and ordering in the fix diff itself, and give that delta population its
  own independent falsification pass, separate from the findings-driven
  pass; the findings list and the declaration do not generate this
  population. Regenerate every gate population (closures, edge lists,
  symmetry tables) from the state with the current round's own diff applied;
  judging this round's diff against the previous round's closure is
  prohibited.

## Acceptance, verification code, observations, light closure

- **Acceptance is built before the fix.** Before authoring, each item's
  acceptance probes exist and have been run against the un-fixed tree, with
  the failing set recorded; a probe that does not fail on the broken form is
  not evidence and is repaired or replaced before authoring starts. A
  probe's pass counts only when the probe demonstrably reached the branch it
  targets (shared cache in play: unique content, or assert non-registration
  before the call; fixture premise: assert its presence). When a probe
  fails, classify the failure as product or instrumentation before counting
  it. A defect that cannot be reproduced deterministically from outside is
  not closed by a probe's pass; closure requires the structural fix plus a
  confirming read, with the probe kept as a boundary guard.
- **Verification code is written under the same discipline.** Derive allowed
  results from the declared property and the reference version's behavior,
  never from the fixed code itself; derive possible results from the final
  real code; collate the two. Write observation functions from observation
  points outside the mechanism being fixed, not as mirrors of its internal
  state. When verification stubs a callee, collate the stub's returnable
  result set against the real callee's. An existing acceptance's expectation
  can itself freeze the defective form as the "correct" result: audit the
  provenance of expectations a behavior-changing fix touches, and where an
  expectation is revised, prove the revision discriminating the same way as
  a new probe.
- **Single observations, raw bindings.** Make each judgment on a single
  observation: when a check and the processing it guards observe the same
  input separately, an order in which only one observation fails becomes a
  defect surface. Read once, and carry that one observation — including
  whether it succeeded — into both judgment and use. When a fix binds a
  version or identity for later comparison, bind the first read's raw
  representation itself — the bytes actually consumed — not a re-derived,
  normalized, or re-read form.
- **Light closure has four conditions**, all required, for closing a minimal
  change inside an existing mechanism with light checks: (a) no change to
  existing contracts or consumer meaning, (b) no new path or state, (c) the
  change actually connects to the existing paths (call edges verified by
  mechanical extraction), (d) no state combinations touched. Smallness of
  the diff is not itself a condition.

## 3.3 Adversarial pass at the proposal stage

Take adversarial review at the fix-proposal stage, before the bundle's own
gates close, from eyes other than the author's. Two admitted forms, with the
form used recorded: (1) an external reviewer (a frontier model or a
non-author agent) — record its divergence from the author's plan and the
adoption rationale for each point; (2) only when no external eye is
available, the supervising side personally executes the full judgment
discipline, recording that independence is reduced and discounting it at the
final check. Absence of a reviewer never licenses skipping the judgment.

When a review catch adopts a plan better than the author's own, include a
per-event learning extraction in the implementation record at the time of the
event, not batched to the round's end: the pattern in the author's plan that
produced the caught shape, which discipline items should have covered it, and
any gap in the discipline itself.

Close the author–review gap at the source: at brief stage, scan the design
for undecided points — states and failure forms on the change surface where
the design text gives no decision. Each is either decided (a design
amendment, before authoring) or recorded as an accepted limit with its
observation point, because an undecided point cannot be closed by any number
of code passes. Give the author the structural enumeration for its surface
(the same population the review will use), disposed cell by cell in the
author return — satisfied, not applicable with a reason, or fixed — so the
first draft is written against the reviewer's population instead of the
property prose alone. For a surface whose behavior is decided by combinations
(ordering, interruption and restart points, second occurrence, reverse order,
equal values, interleaving by a second actor), the shared enumeration is a
product over the applicable dimensions, with the cell total recorded in the
start-gate record; a per-axis list does not satisfy this rule for such a
surface, because the findings live in the combinations the separate axes
never multiply.
