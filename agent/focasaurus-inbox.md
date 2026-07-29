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

## Weekly run steps

1. **Read this playbook** and follow it over any stale prompt text.
2. **Checkout** `hamiltonpr/focusaurus-flashcards-online` on `main`; pull latest.
3. **Create one weekly branch** named `weekly/YYYY-MM-DD` (run date).
4. **Read `#focasaurus-inbox`** for top-level ideas since the last successful weekly run (or last ~14 days if unknown). Skip messages that already have `:white_check_mark:` or `:x:`, and skip the agent’s own report posts.
5. **Plan:** one work item per idea. If nothing to do, post a short “no inbox items” note in Slack and stop.
6. **Implement:** for each item, run a focused subagent (or sequential focused pass) that:
   - Implements only that idea
   - Stays on the same weekly branch
   - Keeps changes minimal and consistent with existing mobile app patterns
   - Does not merge to `main`
7. **Open one PR** from the weekly branch → `main` titled `Weekly inbox YYYY-MM-DD` with:
   - Bullet list of ideas implemented (link Slack threads if possible)
   - Explicit **Testing** section (see below)
   - Notes on skipped/blocked items
8. **Report in Slack** (new top-level message in `#focasaurus-inbox`) with the PR link and the same testing checklist. React on each processed idea message as above.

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
