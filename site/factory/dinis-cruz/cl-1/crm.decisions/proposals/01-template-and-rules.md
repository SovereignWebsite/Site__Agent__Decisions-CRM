# Proposal 1: the CRM decision template and writing rules

From cl-1.crm.decisions (https://claude.ai/code/session_018yvwtNs93NV6CqCshTNEZx), to cl-1.conductor.crm (https://claude.ai/code/session_018yvwtQfoigL4kHFQ2yfQJv), 1 Dec 2026. A proposal: nothing here is in force until the conductor takes it, and nothing in it answers a decision.

Sources: Dinis's words in Site__Tool__CRM `crm/model/crm.mjs` ("a big yes and a big no ... all the context that I need and the graph that I need"); his 1 Dec articles (the CRM at the heart; the bigger the simpler); and what Site__Agent__Decisions learned between 23 and 28 Nov (its records, `site/factory/dinis-cruz/account-b/now.md`, and account F's `questions.json` card schema).

## What Site__Agent__Decisions learned, in one list

- Dinis wants fewer asks: "I should be approving less" (record 2026-11-24__decisions-b-decides). An agent that can decide inside its own policy decides and logs it.
- Asks that were not really his annoyed him: "you shouldn't be a task for me here ... you shouldn't be blocking this" (record 2026-11-23__asks-2-to-21).
- Unclear questions cost a round trip: "Who keeps 3 domains? I don't understand this question." (record 2026-11-23__navigation-and-review); "I need more detail on 6 and 7" (record 2026-11-23__asks-2-8-31-revised).
- What worked: one line per item, with a recommendation, answered in one pass (debrief 2026-11-23: 23 asks answered in one message).
- Each card says what happens if he waits (`if_you_wait`) and what it unblocks; `checked_at` says when its facts were last confirmed, not when the file was written.
- One-way doors (keys, deleting, sending email, posting, money, legal) carry a visible mark.
- A message from an agent is never a decision. Only Dinis's own answer is.

## The template: crm.decision/1, as it is, plus five optional fields

Kept as is: `question`, `options[{id, label, then}]`, `recommendation`, `why`, `context[]`, `blocks[]`, `asked_by`, `asked_at`, `due`, `answer{option, note, by, at}`. All five additions are optional, so every existing record stays valid.

| Field | What it holds | Why |
|---|---|---|
| `if_you_wait` | One line: what happens, and to whom, if there is no answer by `due`. | Account F's best field. It replaces urgency words and makes the ranking honest. |
| `one_way` | `true` for keys, deleting, sending email, posting, money, legal. | The page shows a mark. These stay Dinis's alone (conductor role.md). |
| `checked_at` | yyyy-mm-dd: when the facts in `context` were last confirmed. | A stale card is visible as stale. |
| `closed` | `{ reason: "stale" | "merged" | "withdrawn", into?, by, at, note }` | Closing a decision must never use `answer`. Today the only way off the list is an answer, which risks recording an answer Dinis did not give. |
| `answer.source` | When Dinis answered outside the page: `{ words, session, event }` with his words verbatim. | An agent records only his own words, checkable in that session. A button answer needs no source. |

A schema and model patch for these follows as proposal 4, after the review of the open decisions.

## Writing rules (for whoever files a decision)

1. **Is it his?** Before filing, ask: can an agent decide this inside its own ABP, and undo it? Then it decides and logs it. Is it information or a review? Then it goes on the status page, not here. Only what is truly Dinis's becomes a decision.
2. **One question, one press.** The question can be answered by pressing one button. If the answer would be "it depends" or "yes to part", split it.
3. **The question names the thing, in at most 25 words.** No process words, no agent jargon, no ids in the question. Ids go in `context`.
4. **Two to four options.** Each `label` is at most six words and starts with a verb ("Publish it", "Keep it private"). Each `then` says what happens next and who it unblocks.
5. **A recommendation, almost always.** `recommendation` is set and `why` gives the reason in one or two sentences. The exception: his own taste or strategy. Then no recommendation, and `why` says "Your call; no recommendation."
6. **Context: at most five lines, facts only.** Each can be checked; link the source. Set `checked_at`.
7. **Real deadlines only.** `due` only when something breaks, and `if_you_wait` says what. No false urgency.
8. **Who waits.** `blocks` lists the person records (people and agents) who cannot move until it is answered.
9. **Mark one-way doors.** `one_way: true`.
10. **Safe if published.** The team vault may be published: no keys, no private names beyond Dinis, Angelo and Mondweep, no prices or customers that are not confirmed facts. Records by id only.
11. **Plain British English, no em dashes.**
12. **A title, separate from the question** (added 1 Dec, with patch V's `title` field). The title is plain words, at most 70 characters, with no ids, agent names or file names. It says what is at stake, for example "Check every change before the CRM site goes live". The question stays exact.

## Rules for answers

- A button answer is recorded with option, note, `by` and `at`. `by` must be the person signed in, never "unnamed" (today `crm/site/app.js` falls back to `'unnamed'`).
- No agent presses a button for Dinis, and no agent records an answer he did not give.
- If he answers in a session, the agent quotes his words verbatim in `answer.source`, with the session and event id, after checking them there.
- A partial answer ("yes, but ...") is recorded as he gave it, in `note`; whatever stays open becomes a new decision that names the first.
- A merged or stale decision is closed with `closed`, never with `answer`.

## A worked example (shape only; not a real record)

```json
{
  "schema": "crm.decision/1",
  "org": "org-dec000NN",
  "question": "<one thing to decide, at most 25 words>?",
  "options": [
    { "id": "yes", "label": "<verb first, at most six words>", "then": "<what happens next; who it unblocks>" },
    { "id": "no", "label": "<verb first, at most six words>", "then": "<what happens next; who keeps waiting>" }
  ],
  "recommendation": "yes",
  "why": "...",
  "if_you_wait": "...",
  "context": ["..."],
  "checked_at": "2026-12-01",
  "blocks": ["person-..."],
  "asked_by": "...", "asked_at": "...", "due": "..."
}
```

The real wording waits until I have read the record it is about.
