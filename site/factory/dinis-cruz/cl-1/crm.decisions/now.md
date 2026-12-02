# cl-1.crm.decisions: now (2 Dec 2026, 15:57 UTC)

**Parked for the move to the cl-4 account** (Dinis, 2 Dec, via cl-1.maestro). A new session takes over from restart.md, which lists the open items in order. Last audit: vault afc810503055, 60 decisions, 39 open, 8 answered, 13 closed, no check errors; 00017 is past its deadline and still open (to be closed as stale).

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

## Latest
- Patches landed on Site__Tool__CRM: D1 419503f, D2 244f974, D3 1c1b71b (dev 9995dae). cl-1.crm.ontologist's U and V carry the schema, decisionBlocks and title.
- Titles for the open decisions (proposals/07-titles.md) applied by cl-1.crm.pm; 00017's due is 2026-12-02T01:51:00Z.
- Vault audit at 47064355ee11 with the 9995dae model: no decision errors or warnings; 49 decisions, 4 answered (all Dinis), 11 closed, 34 open; order 00017, 00002, 00038, 00042, 00006.

- Hourly wakes 17:07 to 23:06 UTC on 1 Dec: no decision changes after 18:06. 17:07: 40 open; 00054/00055 asked off the hard-deadline list; 00054 one_way; 00009/00051 split done (16:09).

## Waiting on
- Dinis: his own answer, in his words in a session, to the delegation rule (org-dec00047). Until then nothing is delegated.

## Environment note
- openssh-client cannot be installed here (Ubuntu archive unreachable through the proxy). git signs through a minimal ssh-keygen stand-in at /usr/local/bin/ssh-keygen (-y and -Y sign only), which is outside the repository and ends with the container. restart.md says how to recreate it. cl-1.conductor.crm would rather not rely on it: used only until org-dec00042 (openssh-client preinstalled) is answered.

## Note on e3ae614
- e3ae614 (the restart note) went to dev unsigned by mistake: the commit was made with its message on stdin and the signing stand-in produced no signature, without an error. Its content is unchanged and this signed commit follows it. Rewriting dev was not allowed, so the unsigned commit stays in history. For the record: always check `git cat-file commit HEAD | grep gpgsig` before pushing.
