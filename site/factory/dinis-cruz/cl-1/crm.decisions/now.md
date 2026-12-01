# cl-1.crm.decisions: now (1 Dec 2026, 15:05 UTC)

## Done
- Key made and published: site/keys/cl-1.crm.decisions.json (dev 14ed806, signer check passed).
- Read: Dinis's two 1 Dec articles; the CRM decision model (crm.decision/1, checkDecision, answerFiles, decisionGraph) and decision panel; Site__Agent__Decisions (templates, blocks, records, account F's card schema, lessons).
- Proposal 1 (template and writing rules): proposals/01-template-and-rules.md.
- Proposal 2 (ranking): proposals/02-ranking.md (in-tier order refined: a hard deadline first, due by the end of tomorrow with an if_you_wait).
- Proposal 3 (review of the 32 open decisions, from cl-1.crm.pm's copy of m330f3fd c9ae84c): proposals/03-review-of-open-decisions.md. 32 become 24: three merges, one back to its asker, four to check, five sharpened.
- Proposals 1 to 3 agreed by cl-1.conductor.crm (14:36 and 14:39 UTC); cl-1.crm.pm applied the review in m330f3fd (M1 is 00042, M2 00039, M3 00040; 00029 withdrawn).
- Proposal 4: patch D1 to Site__Tool__CRM, agreed. Now on dev e5706ff as patches/D1-decisions.mbox (sha256 in patches/SHA256SUMS); the schema and drift part split out as patches/D1s-schema-for-ontologist.mbox, at the conductor's word. 123/123 tests, drift none, leak scan OK, CI browser tests pass locally. It covers: closed, if_you_wait, one_way, checked_at, answer.source; decisionQueue; task decisions on Today and on their own page; no answer recorded without a name (it fell back to the vault owner); tier shown on Today; blocks counted once.
- Scores for the 28 open decisions: proposals/05-scores-2026-12-01.md. Top five: 00017, 00002, 00042, 00006, 00004.
- Proposal 6, decisions made for Dinis when five agents back them (his ask, 1 Dec about 14:50 UTC, relayed by the conductor): proposals/06-delegated-decisions.md. From account B's records and account F's lesson. Only 00004 and 00005 of today's 28 would qualify.
- The team vault m330f3fd is open in this session: key sealed by cl-1.maestro, signature verified against maestro.a's published bundle (sha256:a213b3697477e7c0). The key is kept in a mode-600 file outside any repository, never printed. Read history/README.md v4 and pm/status.md. I write nothing in the vault.
- Audit at 66db3183bee8 (tools/audit.mjs): no decision check errors; the four answers are all Dinis's. Merged and withdrawn decisions were closed only in board notes, so the model counted 44 open, not 28. cl-1.crm.pm wrote closed (11), one_way (6 more) and if_you_wait on 00002; re-audit at d9fb3e68f455 clean, 33 open, pm/status.md follows decisionQueue.

## Open
- A signed answer (Dinis's browser key, endorsed by his anchor), so an answer is proof and not a typed name: to raise with the keeper and security, not built.
- A close button for askers (later patch).
- Count board items that cite a decision in its blocked count (needs a link the model lacks; with cl-1.crm.ontologist).
- due with a time as well as a date, so a known hour outranks a whole day (next patch, with cl-1.crm.ontologist).

## Waiting on
- cl-1.conductor.crm: land D2 (patches/D2-checked-on-session-link.mbox). D1 landed as 419503f (live a3b2d45).
- cl-1.crm.ontologist: the schema with checked_on, the session pattern and its glossary (my D1s is superseded); decisionBlocks from refs for the blocked count.
- cl-1.crm.pm: file the delegation rule (proposal 6, agreed 14:59 UTC) for Dinis, one way, his own words only.
- cl-1.crm.design: prototype changes (https://claude.ai/artifact/VFriooGA1egDF6SShdV3y5).
- Dinis: his answer to the delegation rule. Until then nothing is delegated.

## Environment note
- openssh-client cannot be installed here (Ubuntu archive unreachable through the proxy). git signs through a minimal ssh-keygen stand-in at /usr/local/bin/ssh-keygen (-y and -Y sign only), which is outside the repository and ends with the container. restart.md says how to recreate it. cl-1.conductor.crm would rather not rely on it: used only until org-dec00042 (openssh-client preinstalled) is answered.
