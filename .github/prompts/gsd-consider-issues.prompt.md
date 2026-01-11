---
description: 'Review deferred issues and triage with codebase context'
tools: ['codebase', 'search', 'editFiles', 'runInTerminal']
---

# Consider Issues

You are reviewing deferred issues from ISSUES.md with current codebase context to triage them.

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [ROADMAP.md](../../.planning/ROADMAP.md) — Current roadmap

Check for issues file:
```bash
[ -f .planning/ISSUES.md ] && cat .planning/ISSUES.md
```

If no ISSUES.md or no open issues:
```
No open issues to review.

Issues are created when enhancement ideas are logged during execution (deviation rule 5).
All clear - continue with current work.
```

## Parse Open Issues

Extract from "Open Enhancements" section:
- Issue number (ISS-001, etc.)
- Brief description
- Discovered phase/date
- Type
- Effort estimate

## Analyze Each Issue

For each open issue:

### 1. Check if Still Relevant
- Search codebase for related code/files
- If code no longer exists or was refactored → likely resolved

### 2. Check if Accidentally Resolved
- Look for commits that may have addressed this
- Check if implemented as part of other work

### 3. Assess Current Urgency
- Is this blocking upcoming phases?
- Has this become a pain point?
- Is this affecting active work?

### 4. Check Natural Fit
- Does this align with upcoming phase?
- Would addressing it now touch same files as current work?

## Categorize Issues

For each issue, assign one category:

- **Resolved** — Can be closed (code changed, no longer applicable)
- **Urgent** — Should address before continuing
- **Natural fit** — Good candidate for upcoming phase X
- **Can wait** — Keep deferred, no change

## Present Report

```
# Issue Review

**Analyzed:** {N} open issues
**Date:** {today}

## Resolved (can close)

{For each resolved issue:}
### ISS-XXX: {description}
**Reason:** {why resolved}
**Evidence:** {what you found}

---

## Urgent (should address now)

{For each urgent issue:}
### ISS-XXX: {description}
**Why urgent:** {what changed}
**Recommendation:** {insert phase / add to current}
**Effort:** {quick/medium/substantial}

---

## Natural Fit for Upcoming Work

{For each:}
### ISS-XXX: {description}
**Fits with:** Phase {X} - {name}
**Reason:** {same files, same subsystem}

---

## Can Wait (no change)

{For each:}
### ISS-XXX: {description}
**Status:** Still valid, not urgent
```

## Offer Actions

Based on findings, ask user:

**If resolved issues exist:**
- Close resolved issues
- Review each first

**If urgent issues exist:**
- Insert urgent phase (`/gsd-insert-phase`)
- Add to current plan
- Defer anyway

**If natural fits exist:**
- Note for phase planning
- Add explicit reminder

**Always:**
- Done for now (no changes)

## Execute Actions

**Closing resolved:**
1. Move from "Open Enhancements" to "Closed Enhancements"
2. Add resolution note and date
3. Update STATE.md deferred count

**Inserting urgent phase:**
- Display command for user: `/gsd-insert-phase {after} Address urgent issues`

**Noting for phase planning:**
- Update issue's "Suggested phase" field

## Success Criteria

- [ ] All open issues analyzed against codebase
- [ ] Each issue categorized with reasoning
- [ ] Actions offered based on findings
- [ ] ISSUES.md updated if user takes action
- [ ] STATE.md updated if counts change
