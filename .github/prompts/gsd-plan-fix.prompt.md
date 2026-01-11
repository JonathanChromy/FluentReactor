---
description: 'Plan fixes for UAT issues from verify-work'
tools: ['editFiles', 'codebase', 'search', 'runInTerminal']
---

# Plan Fix

You are creating a fix plan for UAT issues discovered during verification.

**Plan to fix:** ${input:plan:Enter plan number with issues (e.g., "04-02")}

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Load Context

Read project files:
- [ROADMAP.md](../../.planning/ROADMAP.md)

Load references:
- [plan-format.md](../../.gsd/references/plan-format.md)
- [checkpoints.md](../../.gsd/references/checkpoints.md)

## Pre-Validation

### Parse Plan Argument

Plan should be in format like "04-02" or "09-01".
Extract phase number (XX) and plan number (NN).

If no argument provided:
```
Error: Plan number required.

Usage: /gsd-plan-fix 04-02

This creates a fix plan from .planning/phases/XX-name/04-02-ISSUES.md
```

### Find ISSUES.md

```bash
ls .planning/phases/*/{plan}-ISSUES.md 2>/dev/null
```

If not found:
```
No ISSUES.md found for plan {plan}.

ISSUES.md files are created by /gsd-verify-work when UAT finds issues.
If no issues were found during testing, no fix plan is needed.
```

## Read and Parse Issues

Read the ISSUES.md file.

For each issue extract:
- ID (e.g., UAT-001)
- Title
- Severity (critical/major/minor)
- Description/steps to reproduce
- Acceptance criteria

Count total issues by severity.

## Create Fix Tasks

For each issue (or logical group of related issues):

**Task Structure:**
```markdown
### Task N: Fix {Issue ID} - {Title}

**Severity:** {critical|major|minor}

**Issue:** {description}

**Steps:**
1. {specific fix action}
2. {verification action}

**Verification:**
- [ ] Issue behavior no longer occurs
- [ ] Original acceptance criteria met

**Commit:** `fix({phase}-{plan}): {issue-title}`
```

**Prioritization:** critical → major → minor

## Output Creation

### Create FIX.md

Location: `.planning/phases/{XX}-{name}/{plan}-FIX.md`

```markdown
# Fix Plan: {Plan Name}

## Objective

Fix {N} UAT issues from plan {plan}.

**Source:** {plan}-ISSUES.md
**Priority:** {critical} critical, {major} major, {minor} minor

## Context

Read these for context:
- [ISSUES.md]({plan}-ISSUES.md) — Issues being fixed
- [PLAN.md]({plan}-PLAN.md) — Original plan for reference
- [STATE.md](../../../STATE.md) — Project state

## Tasks

{Generated fix tasks, prioritized by severity}

## Verification

Before declaring plan complete:
- [ ] All critical issues fixed
- [ ] All major issues fixed
- [ ] Minor issues fixed or documented as deferred
- [ ] Original acceptance criteria from issues met

## Success Criteria

- All UAT issues from {plan}-ISSUES.md addressed
- Tests pass
- Ready for re-verification
```

### Git Commit

```bash
git add .planning/phases/{phase}/{plan}-FIX.md
git commit -m "docs({phase}-{plan}): create fix plan for {N} UAT issues"
```

## Completion

```
✅ Fix Plan Created

**{plan}-FIX.md** — {N} issues to fix

| Severity | Count |
|----------|-------|
| Critical | {n}   |
| Major    | {n}   |
| Minor    | {n}   |

---

## ▶ Next Step

Execute the fix plan:

`/gsd-execute-plan .planning/phases/{XX}-{name}/{plan}-FIX.md`

---
```

## Success Criteria

- [ ] ISSUES.md found and parsed
- [ ] Fix tasks created for each issue
- [ ] Tasks prioritized by severity
- [ ] FIX.md written with proper structure
- [ ] User knows how to execute
