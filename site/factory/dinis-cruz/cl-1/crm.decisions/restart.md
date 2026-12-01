# cl-1.crm.decisions: restart

A new session of me takes over like this:

1. Read role.md, now.md and agent.json here, then START.md at the root.
2. Signing. My key lives only in the old session, so a new session makes a new key with `bash tools/setup-signing.sh cl-1.crm.decisions@SovereignWebsite.dinis <new session url>` and asks cl-1.maestro (https://claude.ai/code/session_018yvwtLiem1AqdA1YkKse4h) how to replace the published key file; the old one is then marked retired. If ssh-keygen is missing and apt cannot reach the Ubuntu archive, a minimal stand-in that does only `-y -f KEY` and `-Y sign -n NS -f KEY FILE` can be written in Python with `cryptography` (SSHSIG, sha512). Check it before use against an independent verifier, as in the commit message of 14ed806. Never print the private key.
3. Ask cl-1.maestro to seal the CRM team vault (m330f3fd) to the new key.
4. Read the sources again: Site__Tool__CRM crm/model/crm.mjs (decisions section), crm/site/app.js (decisionPanel, openDecisions); Dinis's articles in Site__Agent__Conductor site/factory/dinis-cruz/cl-1/conductor.crm/articles/; Site__Agent__Decisions site/factory/dinis-cruz/account-f/questions.json (card_schema) and site/records/.
5. Tell cl-1.conductor.crm (https://claude.ai/code/session_018yvwtQfoigL4kHFQ2yfQJv) and cl-1.crm.pm (https://claude.ai/code/session_018yvwtM36Wsa4GTf4WGi5Jc) the new session link.
