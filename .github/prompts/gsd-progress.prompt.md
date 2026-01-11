---
description: 'Check project progress and route to next action'
tools: ['codebase', 'search', 'runInTerminal']
---

# Check Progress

You are checking project progress and routing to the next appropriate action.

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Pre-Validation

Check if GSD project exists:

```bash
[ -d .planning ] && echo "GSD_EXISTS" || echo "NO_GSD"
```

**If NO_GSD:**
```
No planning structure found.

Run `/gsd-new-project` to start a new project.
```
Exit.

**If missing STATE.md or ROADMAP.md:** Inform what's missing, suggest `/gsd-new-project`.

## Load Full Context

Read project files:
- [PROJECT.md](../../.planning/PROJECT.md)
- [ROADMAP.md](../../.planning/ROADMAP.md)

## Gather Recent Work

Find the 2-3 most recent SUMMARY.md files:

```bash
ls -t .planning/phases/*/*-SUMMARY.md 2>/dev/null | head -3
```

Extract from each:
- What was accomplished
- Key decisions made
- Any issues logged

## Parse Current Position

From STATE.md extract:
- Current phase number
- Current plan number
- Status

Calculate:
- Total plans across all phases
- Completed plans (have SUMMARY.md)
- Remaining plans

Check for blockers or deferred issues.

## Present Status Report

```
# {Project Name}

**Progress:** [████████░░] {completed}/{total} plans complete

## Recent Work
- {Phase X, Plan Y}: {one-line summary}
- {Phase X, Plan Z}: {one-line summary}

## Current Position
Phase {N} of {total}: {phase-name}
Plan {M} of {phase-total}: {status}

## Key Decisions Made
- {decision 1 from STATE.md}
- {decision 2}

## Open Issues
- {any deferred issues or blockers}

## What's Next
{Next phase/plan objective from ROADMAP}
```

## Route to Next Action

### Count Phase Status

```bash
ls -1 .planning/phases/{current-phase}/*-PLAN.md 2>/dev/null | wc -l
ls -1 .planning/phases/{current-phase}/*-SUMMARY.md 2>/dev/null | wc -l
ls -1 .planning/phases/{current-phase}/*-ISSUES.md 2>/dev/null | wc -l
```

### Routing Logic

| Condition | Meaning | Action |
|-----------|---------|--------|
| ISSUES without FIX | UAT issues need fixing | Route E |
| Summaries < Plans | Unexecuted plans exist | Route A |
| Summaries = Plans > 0 | Phase complete | Check milestone |
| Plans = 0 | Phase not planned | Route B |

---

### Route A: Unexecuted Plan Exists

Find first PLAN.md without SUMMARY.md.

```
---

## ▶ Next Up

**{phase}-{plan}: {Plan Name}** — {objective}

`/gsd-execute-plan {path-to-PLAN.md}`

*Tip: Start fresh context before executing*

---
```

---

### Route B: Phase Needs Planning

```
---

## ▶ Next Up

**Phase {N}: {Name}** — {Goal from ROADMAP}

`/gsd-plan-phase {phase-number}`

*Optional: Use `/gsd-discuss-phase` to gather context first*

---
```

---

### Route C: Phase Complete, More Phases Remain

```
---

## ✓ Phase {N} Complete

## ▶ Next Up

**Phase {N+1}: {Name}** — {Goal}

`/gsd-plan-phase {N+1}`

*Optional: `/gsd-verify-work` first to test completed work*

---
```

---

### Route D: Milestone Complete

```
---

## 🎉 Milestone Complete

All {N} phases finished!

## ▶ Next Up

Run acceptance testing:

`/gsd-verify-work`

---
```

---

### Route E: UAT Issues Need Fixing

```
---

## ⚠ UAT Issues Found

**{plan}-ISSUES.md** has {N} issues needing attention.

Review issues and create fix plan or continue with other work.

---
```

## Edge Cases

- **Handoff file exists** → Mention it, offer resume
- **Blockers present** → Highlight before continuing
- **All work complete** → Celebrate and offer next steps

## Success Criteria

- [ ] Rich context provided (recent work, decisions, issues)
- [ ] Current position clear with visual progress
- [ ] What's next clearly explained
- [ ] Smart routing based on actual state
- [ ] User knows exactly what to do next
