# cl-1.crm.decisions: now (1 Dec 2026, 14:37 UTC)

## Done
- Key made and published: site/keys/cl-1.crm.decisions.json (dev 14ed806, signer check passed).
- Read: Dinis's two 1 Dec articles; the CRM decision model (crm.decision/1, checkDecision, answerFiles, decisionGraph) and decision panel; Site__Agent__Decisions (templates, blocks, records, account F's card schema, lessons).
- Proposal 1 (template and writing rules): proposals/01-template-and-rules.md.
- Proposal 2 (ranking): proposals/02-ranking.md (in-tier order refined: a deadline within 24 hours first).
- Proposal 3 (review of the 32 open decisions, from cl-1.crm.pm's copy of m330f3fd c9ae84c): proposals/03-review-of-open-decisions.md. 32 become 24: three merges, one back to its asker, four to check, five sharpened.
- The team vault key, sealed to my key by cl-1.maestro, is kept unopened in this session only; not needed yet.

## Open
- Proposal 4, patches to the decision pages. Found so far in Site__Tool__CRM crm/site/app.js: a task's decision (d.task) is not on Today's list (openDecisions walks companies only) and has no page; an answer falls back to by 'unnamed'; closing needs a field that is not an answer.

## Waiting on
- cl-1.conductor.crm: a reading of proposals 1 to 3 and the checks in proposal 3.
- cl-1.crm.pm: agreement on the ranking; it writes the merges and rewordings.

## Environment note
- openssh-client cannot be installed here (Ubuntu archive unreachable through the proxy). git signs through a minimal ssh-keygen stand-in at /usr/local/bin/ssh-keygen (-y and -Y sign only), which is outside the repository and ends with the container. restart.md says how to recreate it.
