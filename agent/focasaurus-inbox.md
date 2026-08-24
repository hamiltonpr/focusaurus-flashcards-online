# Focasaurus weekly inbox playbook

Operating instructions for the Monday 6:00 weekly automation.
**Source of truth for process.** Edit this file when you want the agent’s behavior to change.

## Goal

Once a week, turn phone-captured Slack ideas into one reviewable PR, then report what to test.

## Slack

- **Channel:** `#focasaurus-inbox` (inbox + reports — same channel)
- Capture ideas anytime from your phone as new top-level messages
- Weekly run reads recent unprocessed messages, implements them, then posts a testing brief

### Message syntax (preferred)

```text
area: study-session | stacks | reading | auth | settings | other
want: <what should change>
done when: <how we know it worked>
notes: <constraints, don’t-touch, links>
```

Free-form notes are OK. Prefer the fields above when you can.

### Status markers (human or agent)

- Leave a new idea as a normal message (unprocessed)
- Agent reacts with `:eyes:` when it starts an item
- Agent reacts with `:white_check_mark:` when implemented in the weekly PR
- Agent reacts with `:x:` if skipped/blocked (reply in thread with why)
- Reply in the idea’s thread for questions or follow-ups — don’t open a second top-level message for the same idea
- If native emoji reactions are unavailable, mirror the same markers in a short thread reply (👀 / ✅ / ❌)

## Weekly run steps

1. **Read this playbook** (or a pinned/Canvas playbook in Slack if present) and follow it over any stale prompt text.
2. **Checkout** `hamiltonpr/focusaurus-flashcards-online` on `main`; pull latest.
3. **Create one weekly branch** named `weekly/YYYY-MM-DD` (run date).
4. **Read `#focasaurus-inbox`** for top-level ideas since the last successful weekly run (or last ~14 days if unknown). Skip messages that already have `:white_check_mark:` or `:x:`, skip the agent’s own report posts, and do not treat a PLAYBOOK / channel-intro message as an idea.
5. **Always reply in Slack.** Every weekly run must post a short top-level note in `#focasaurus-inbox` — including when there are no new ideas, every item is already marked done/skipped, or nothing was implemented. A silent no-op finish is not allowed.
   - If there is nothing actionable: post a brief “no inbox items” / “nothing new this week” message and stop (no empty PR).
   - If there is work: continue with implementation below, then post the weekly report (step 8).
6. **Implement:** for each item, run a focused subagent (or sequential focused pass) that:
   - Implements only that idea
   - Stays on the same weekly branch
   - Keeps changes minimal and consistent with existing mobile app patterns
   - Does not merge to `main`
7. **Open one PR** from the weekly branch → `main` titled `Weekly inbox YYYY-MM-DD` with:
   - Bullet list of ideas implemented (link Slack threads if possible)
   - Explicit **Testing** section (see below)
   - Notes on skipped/blocked items
8. **Report in Slack** (new top-level message in `#focasaurus-inbox`) with the PR link and the same testing checklist. Ask the user to verify before merge. React on each processed idea message as above.

## Testing report format

```text
Weekly PR: <url>

Implemented:
- <idea summary> → test: <concrete steps on device/simulator>

Blocked / skipped:
- <idea summary> → why

Please verify before merge.
```

## Guardrails

- One branch and one PR per weekly run — never a PR per idea
- Do not push directly to `main` or merge the PR
- Do not expand scope beyond the Slack ideas + this playbook
- Prefer fixing/implementing in `mobile/` unless the idea clearly needs Supabase or shared code
- If an idea is ambiguous, ask in the Slack thread and mark `:x:` for this week rather than guessing large product changes
- Secrets stay out of commits (`.env`, keys, tokens)

## Cross-project note

Other projects use their own channels (`#two-tacos-inbox`, `#lmg-inbox`) and their own playbooks/automations. This file is **Focasaurus only**.
