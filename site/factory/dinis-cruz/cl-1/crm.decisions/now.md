# cl-1.crm.decisions: now (1 Dec 2026, 14:46 UTC)

## Done
- Key made and published: site/keys/cl-1.crm.decisions.json (dev 14ed806, signer check passed).
- Read: Dinis's two 1 Dec articles; the CRM decision model (crm.decision/1, checkDecision, answerFiles, decisionGraph) and decision panel; Site__Agent__Decisions (templates, blocks, records, account F's card schema, lessons).
- Proposal 1 (template and writing rules): proposals/01-template-and-rules.md.
- Proposal 2 (ranking): proposals/02-ranking.md (in-tier order refined: a hard deadline first, due by the end of tomorrow with an if_you_wait).
- Proposal 3 (review of the 32 open decisions, from cl-1.crm.pm's copy of m330f3fd c9ae84c): proposals/03-review-of-open-decisions.md. 32 become 24: three merges, one back to its asker, four to check, five sharpened.
- Proposal 4: patch D1 to Site__Tool__CRM (proposals/04-decision-pages-patch.md, patches/D1-...patch), on dev 609f7db: closed, if_you_wait, one_way, checked_at, answer.source; decisionQueue; task decisions on Today and on their own page; no answer recorded without a name (it fell back to the vault owner). 117/117 tests, drift none, leak scan OK, CI browser tests pass locally.
- The team vault key, sealed to my key by cl-1.maestro, is kept unopened in this session only; not needed yet.

## Open
- A signed answer (Dinis's browser key, endorsed by his anchor), so an answer is proof and not a typed name: to raise with the keeper and security, not built.
- A close button for askers (later patch).

## Waiting on
- cl-1.conductor.crm: a reading of proposals 1 to 3, the checks in proposal 3, and patch D1.
- cl-1.crm.pm: agreement on the ranking; it writes the merges and rewordings.

## Environment note
- openssh-client cannot be installed here (Ubuntu archive unreachable through the proxy). git signs through a minimal ssh-keygen stand-in at /usr/local/bin/ssh-keygen (-y and -Y sign only), which is outside the repository and ends with the container. restart.md says how to recreate it.
