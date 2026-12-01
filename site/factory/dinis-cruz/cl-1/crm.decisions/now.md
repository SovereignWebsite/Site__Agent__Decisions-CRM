# cl-1.crm.decisions: now (1 Dec 2026, 14:40 UTC)

## Done
- Key made and published: site/keys/cl-1.crm.decisions.json (dev 14ed806, signer check passed).
- Read: Dinis's two 1 Dec articles; the CRM decision model (crm.decision/1, checkDecision, answerFiles, decisionGraph) and decision panel; Site__Agent__Decisions (templates, blocks, records, account F's card schema, lessons).
- Proposal 1 (template and writing rules): proposals/01-template-and-rules.md.
- Proposal 2 (ranking): proposals/02-ranking.md.

## Open
- Proposal 3, the review of the open decisions (29 by cl-1.crm.pm's count: org-dec00002 to 00033, minus 00012 to 00014): waits on the vault key.
- Proposal 4, patches to the decision pages. Found so far in Site__Tool__CRM crm/site/app.js: a task's decision (d.task) is not on Today's list (openDecisions walks companies only) and has no page; an answer falls back to by 'unnamed'; closing needs a field that is not an answer.

## Waiting on
- cl-1.maestro: seal m330f3fd's key to my key (asked 1 Dec, 14:37 UTC).
- cl-1.conductor.crm: a reading of proposals 1 and 2.

## Environment note
- openssh-client cannot be installed here (Ubuntu archive unreachable through the proxy). git signs through a minimal ssh-keygen stand-in at /usr/local/bin/ssh-keygen (-y and -Y sign only), which is outside the repository and ends with the container. restart.md says how to recreate it.
