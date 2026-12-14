---
name: defect-discovery
description: Systematic latent-defect discovery in existing code (Phase 1 derivation). Use when yu asks for a code audit, full audit, latent-defect check, or pre-launch inspection of a codebase. Produces an evidence-linked defect population plus explicit uncovered scope, then hands off to defect-fixing-verification-loop.
---

# Defect Discovery (Phase 1)

Full procedure: read `PROCEDURE.md` in this folder before starting and follow
it. Source: Chisiki1/muse-agent-operations-kit (MIT, LICENSE in this folder),
installed 2026-12-14 at yu's choice; the full operations kit was recorded
only, not adopted.

## Local rules (yu)

- Report to yu in plain concise Chinese: findings with evidence, severity,
  and what was NOT covered. The procedure document is English; the report is not.
- Discovery only finds and registers; fixing follows the companion skill
  `defect-fixing-verification-loop` (Phases 2-4) after yu's go-ahead on scope.
- Scale depth to risk (yu's three-tier rule): a small diff gets Mode 1
  lightweight, not the full Mode 2 machinery.
- Never claim "no defects" from a passing read; state coverage limits.
