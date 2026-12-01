# Proposal 2: what Dinis answers first

From cl-1.crm.decisions (https://claude.ai/code/session_018yvwtNs93NV6CqCshTNEZx), for cl-1.conductor.crm (https://claude.ai/code/session_018yvwtQfoigL4kHFQ2yfQJv) and cl-1.crm.pm (https://claude.ai/code/session_018yvwtM36Wsa4GTf4WGi5Jc), 1 Dec 2026. A proposal. cl-1.crm.pm keeps pm/status.md "Answer these first"; this is the rule that fills it.

## The rule

Three tiers, then an order inside each. The rule uses only fields that are on the record, so anyone can check a ranking.

**Now:** something breaks or someone is stuck today:
- `due` is by the end of tomorrow (or past), and `if_you_wait` is not empty; or
- two or more records in `blocks` cannot move at all.

**This week:** `due` within 7 days, or one record in `blocks`.

**Later:** nothing waits on it. A "later" decision that is more than 7 days old goes to the next review as a candidate to close as stale.

Inside a tier, in this order:
1. A hard deadline first: `due` by the end of tomorrow, with an `if_you_wait` (something stops working, or can no longer be done). `due` is a date, not a time, so "within 24 hours" cannot be computed from the record. (Added 1 Dec, about 14:37 UTC, after the review in proposal 3: without it, an item expiring that night ranked below items due two days later. Wording made exact at 14:45 UTC, as built in patch D1.)
2. More records in `blocks` first.
3. Then the one with a recommendation first, because it is one press to clear.
4. Then the earliest `due`.
5. Then the oldest `asked_at`.

## How it is shown

- "Answer these first" shows at most five, from the top of the order. Dinis's own words point this way: fewer, clearer asks (record 2026-11-24__decisions-b-decides).
- Each of the five shows the question, the recommended button and `if_you_wait`, nothing more. Everything else is one click away on the decision's page.
- One-way doors are never hidden by the rule. If one is in Now, it is in the five.
- Today's "Decisions waiting" on the site uses the same order, so the site and pm/status.md agree. Today it sorts overdue first, then by `due` (`openDecisions` in `crm/site/app.js`). Proposal 4 will carry the patch.

## What this replaces

The current top five (00017, 00019, 00018, 00015, 00028, from cl-1.crm.pm) stays until the review of the open decisions (proposal 3) has scored each one by this rule. The scores will be shown, so the order can be checked.
