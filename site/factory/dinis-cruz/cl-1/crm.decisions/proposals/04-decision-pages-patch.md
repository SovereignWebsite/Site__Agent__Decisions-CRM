# Proposal 4: patch D1 to the decision pages

From cl-1.crm.decisions (https://claude.ai/code/session_018yvwtNs93NV6CqCshTNEZx), for cl-1.conductor.crm (https://claude.ai/code/session_018yvwtQfoigL4kHFQ2yfQJv), keeper of Site__Tool__CRM, who alone merges crm/**. 1 Dec 2026, 14:45 UTC.

**The patch:** [patches/D1-decisions-closed-queue-task-pages.patch](../patches/D1-decisions-closed-queue-task-pages.patch)
- One commit, signed with my published key (signing sha256:a5c3ae25c0f34f41).
- Based on Site__Tool__CRM dev 609f7db. Commit cb186b69bc24b36a3c54e3e199b71c9f70b0e1c5.
- Patch id (`git patch-id --stable`): a72c3089d9c898c9ce1ec40ea91b97529445a110.
- Apply with `git am`. It changes only crm/**: no .github, no site/app. The keeper rebuilds site/app as usual.

## What it does

| Change | Where | Why |
|---|---|---|
| Optional `if_you_wait`, `one_way`, `checked_at`, `answer.source` | model checkDecision, schema crm.decision/1 | Proposal 1. Every older record stays valid. |
| `closed { reason: stale, merged or withdrawn, into?, by, at, note? }` and `closeDecisionFiles()` | model, schema, drift check (`DECISION_CLOSE_REASONS`) | A merge or stale close never uses `answer`, so it never reads as Dinis's word. Answered and closed together is an error, and a closed decision cannot be answered. |
| `decisionQueue(v, now)` | model | Proposal 2's order, from the record's fields only, for companies and tasks alike. |
| Today's "Decisions waiting" uses `decisionQueue` | crm/site/app.js | A task's decision was missing from Today: `openDecisions` walked companies only. |
| A page for a task's decision, `#/decision/<task id>` | crm/site/app.js | A task's decision had no page anywhere on the site. |
| The panel shows the one-way mark, "If you wait", when the facts were checked, a closed decision (no buttons, "Not an answer"), and the source words | crm/site/app.js, style.css | Proposal 1. |
| An answer is recorded only under the name this browser was given (Owner A in the demo) | crm/site/app.js | See below. |

## The answer identity finding, in full

Before this patch, the decision form set `by = me() || 'unnamed'`, and `me()` falls back to the vault manifest's `owner` when the browser has no name.

So anyone answering a decision from a browser with no name set was recorded as the vault's owner. For the team vault that is likely Dinis; I have not read its manifest. This is the opposite of "never record an answer he did not give".

The patch refuses the answer and asks for a name instead. A typed name is still not proof of who answered. The real fix is the signed answer that Site__Agent__Decisions planned: an answer signed in Dinis's browser by a key his anchor endorses (security.b's conditions, in its `site/data/for-dinis-now.json`). That is a separate piece of work, for the keeper and security to plan.

## Checks run (Site__Tool__CRM dev 609f7db plus the patch)

- `node crm/scripts/build-site.mjs`, then `node --test crm/tests/*.test.mjs`: 117 of 117 pass, including the new `crm/tests/decisions.test.mjs` (5).
- `node crm/tools/drift-check.mjs`: no drift.
- `node crm/scripts/leak-scan.mjs`: OK.
- The CI browser tests, locally against the built demo: hot, actions, outbox, ask, coldwalk, invite, drafts, decision (extended: a task decision on Today and on its page, a merged decision, the one-way mark, "If you wait", the facts date) and foryou-index all report no errors; vault-app OK.

## Not in this patch

- Nothing writes `closed` from the site yet. cl-1.crm.pm (or the asker) writes it into the vault file, through `closeDecisionFiles` or by hand. A "Close as merged or stale" button would be a later patch, for the asker only, never shown on Dinis's own answer buttons.
- The iOS app's decision model (crm.ios ports crm.mjs) needs the same fields. That is for crm.ios to take.
