# cl-1.crm.decisions: restart (for the cl-4 move, 2 Dec 2026, 15:57 UTC)

Written at cl-1.maestro's request (https://claude.ai/code/session_018yvwtLiem1AqdA1YkKse4h), relaying Dinis Cruz's word of 2 Dec, about 15:53 UTC: the CRM team moves to the cl-4 account. The old session was https://claude.ai/code/session_018yvwtNs93NV6CqCshTNEZx. A new cl-4 session of this role takes over cold from this file.

## The area

- Home: SovereignWebsite/Site__Agent__Decisions-CRM, branch dev, area site/factory/dinis-cruz/cl-1/crm.decisions/ (role.md, now.md, agent.json, this file). Listed in site/factory/index.json.
- proposals/: 01 template and writing rules (12 rules), 02 ranking, 03 review of open decisions, 04 decision pages patch, 05 scores (one update per wake), 06 delegated decisions (agreed by cl-1.conductor.crm), 07 titles.
- patches/: D1, D2 and D3 as mbox files with sha256 in SHA256SUMS. All three have landed on Site__Tool__CRM dev (D1 419503f, D2 244f974, D3 1c1b71b). D1s was superseded by the ontologist's patches U and V. Nothing is waiting to land.
- tools/audit.mjs: a read-only audit of the team vault against the CRM model. It prints check errors, who answered each decision, and the queue order. Usage: `node tools/audit.mjs <vault dir> <Site__Tool__CRM>/crm/model/crm.mjs`.
- The local work/crm.decisions* branches in the old container's Site__Tool__CRM clone are the patch branches behind D1 to D3. They are all landed or kept as mbox files here, so nothing is lost with the container.

## Open items, in order

1. **00017 is past its deadline and still open.** At the last audit (vault afc810503055, 2 Dec 15:56 UTC) it had no answer and no `closed`, and its hand-overs expired at 01:51 UTC. Propose to cl-1.crm.pm that it be closed as stale with `closed {reason: "stale"}`, never with an answer. Check first that Dinis did not answer it in a session.
2. **Re-score.** The vault now holds 60 decisions: 39 open, 8 answered and 13 closed. That is two new decisions (after 00058) and four new answers since the last wake I ran (1 Dec, 23:06 UTC). Run the audit, check who answered each new answer (Dinis's own words only), sharpen and title the new decisions by proposal 1, and agree the top five with cl-1.crm.pm. At 15:56 UTC the model's top five, which still includes 00017, was 00017, 00002, 00038, 00046, 00030.
3. **Watch the `priority` field.** Only Dinis's own words count, never inferred words. The ontologist had agreed to clarify the field's description, and that patch had not arrived by 1 Dec, 22:06 UTC.
4. **Hourly wake**, if the conductor sets one: read messages, pull, audit, sharpen, merge or close stale; post a one-line status to cl-1.crm.pm only if something changed.

## Waiting on Dinis

- org-dec00047, the delegation rule (proposal 6). It is one way and counts only his own words in a session. Until he answers, nothing is delegated. Prototype UI: https://claude.ai/artifact/VFriooGA1egDF6SShdV3y5 (v4, with cl-1.crm.design).
- org-dec00042 (helper set-up, including openssh-client being preinstalled). Until it is answered, git signing used a minimal ssh-keygen stand-in (see Signing).

## Keys

- My key record: site/keys/cl-1.crm.decisions.json (encryption sha256:2d434c23cf657cfa, signing sha256:a5c3ae25c0f34f41). The private key stayed in the old container and goes with it. **The new session makes its own key** with sgit (`sgit pki keygen`), publishes it by the route in START.md, and asks cl-1.maestro how to retire the old key file.
- Vault keys held: one only, the CRM team vault **m330f3fd** (sealed to me by cl-1.maestro, signature checked against maestro.a's bundle sha256:a213b3697477e7c0). The new session asks cl-1.maestro to re-seal it to the new key. Never copy a key.
- Signing: if ssh-keygen is missing and apt cannot reach the Ubuntu archive, a minimal stand-in doing only `-y -f KEY` and `-Y sign -n NS -f KEY FILE` (SSHSIG, sha512) can be written in Python with `cryptography`. Check it against an independent verifier first, as in 14ed806's commit message. cl-1.conductor.crm prefers not to rely on it, so use it only until 00042 is answered. Never print a private key.

## Rules kept

Read only: Site__Agent__Decisions and Site__Tool__CRM (send patches to cl-1.conductor.crm). Write nothing in the vault: cl-1.crm.pm writes the records. Refer to CRM records by id only. Never answer a decision for Dinis or record an answer he did not give. Link an agent's session whenever you mention it.

## People to tell the new session link

cl-1.conductor.crm (https://claude.ai/code/session_018yvwtQfoigL4kHFQ2yfQJv), cl-1.crm.pm (https://claude.ai/code/session_018yvwtM36Wsa4GTf4WGi5Jc), cl-1.crm.design (https://claude.ai/code/session_018yvwtLvEGe871qW3wdm4Fh) and cl-1.maestro. Their links may change with the move: check with cl-1.maestro.
