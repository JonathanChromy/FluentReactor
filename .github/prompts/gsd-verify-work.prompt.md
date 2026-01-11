---
description: 'Guide user acceptance testing of completed work'
tools: ['codebase', 'search', 'runInTerminal', 'editFiles']
---

# Verify Work

You are guiding user acceptance testing (UAT) of recently completed work.

**Scope to verify:** ${input:scope:Enter phase or plan number to test (e.g., "4" or "04-02"), or leave empty for most recent}

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Load Context

Read project files:
- [ROADMAP.md](../../.planning/ROADMAP.md)

Load workflow:
- [verify-work.md](../../.gsd/workflows/verify-work.md)
- [uat-issues.md](../../.gsd/templates/uat-issues.md)

## Scope Detection

If no scope provided:
1. Find most recently completed plan (has SUMMARY.md)
2. Confirm: "Testing {plan-name}. Continue?"

If scope provided:
1. Parse as phase number (e.g., "4") or plan number (e.g., "04-02")
2. Find corresponding SUMMARY.md
3. Verify it exists (can't test unexecuted plans)

## Load Deliverables

Read the SUMMARY.md for the scope being tested.

Extract:
- What was accomplished
- Key deliverables/features
- Files created or modified

## Generate Test Checklist

Based on deliverables, create a testable checklist:

```markdown
## Test Checklist

### Feature: {Feature Name}
- [ ] {Specific testable behavior 1}
- [ ] {Specific testable behavior 2}
- [ ] {Edge case to verify}

### Feature: {Feature Name 2}
- [ ] {Specific testable behavior}
...
```

**Guidelines:**
- Each item should be something the USER can manually verify
- Be specific: "Button shows loading state" not "Button works"
- Include edge cases and error scenarios
- Focus on user-visible behavior

## Guide Testing

For each test item:

1. **Present the test** — What to verify and how
2. **Wait for result** — Ask user: Pass, Fail, Partial, or Skip
3. **Capture details** — If failed or partial, get specifics
4. **Move to next** — Continue through checklist

### Interaction Pattern

```
## Test 1: {Description}

**How to test:**
{Step-by-step instructions}

**Expected result:**
{What should happen}

---

**Result?**
- Pass — Works as expected
- Fail — Does not work
- Partial — Works but with issues
- Skip — Cannot test right now
```

## Capture Issues

For any Fail or Partial results, gather:
- What happened vs. expected
- Steps to reproduce
- Severity (blocker, major, minor)
- Screenshots/logs if available

## Log Issues

If any issues found, create/append to issues file:

**Location:** `.planning/phases/{XX}-{name}/{phase}-{plan}-ISSUES.md`

```markdown
# UAT Issues: {Plan Name}

Tested: {date}
Scope: {what was tested}

## Issues

### Issue 1: {Title}
- **Severity:** {blocker|major|minor}
- **Expected:** {what should happen}
- **Actual:** {what happened}
- **Steps:** {reproduction steps}
- **Status:** Open

### Issue 2: ...
```

## Present Summary

```
## UAT Summary

**Scope:** {phase/plan tested}
**Date:** {today}

### Results
- ✅ Passed: {N}
- ❌ Failed: {N}
- ⚠️ Partial: {N}
- ⏭️ Skipped: {N}

### Verdict
{PASS | PASS WITH ISSUES | NEEDS WORK}

{If issues}
Issues logged to: .planning/phases/{phase}/{plan}-ISSUES.md
```

## Route Next Steps

Based on results:

### All Passed
```
---

## ✅ UAT Passed

All tests passed! Ready to continue.

**Next:** `/gsd-progress` to see what's next

---
```

### Issues Found
```
---

## ⚠️ Issues Found

{N} issues logged for follow-up.

**Options:**
- `/gsd-progress` — Continue with other work
- Address issues now (review ISSUES.md)

---
```

### Blockers Found
```
---

## 🛑 Blockers Found

{N} blocking issues need resolution before continuing.

Review: .planning/phases/{phase}/{plan}-ISSUES.md

---
```

## Anti-Patterns

- ❌ Don't run automated tests (that's for CI)
- ❌ Don't assume test results — USER reports outcomes
- ❌ Don't skip guidance — walk through each test
- ❌ Don't dismiss minor issues — log everything
- ❌ Don't fix issues during testing — capture for later

## Success Criteria

- [ ] Test scope identified from SUMMARY.md
- [ ] Checklist generated based on deliverables
- [ ] User guided through each test
- [ ] All results captured (pass/fail/partial/skip)
- [ ] Issues logged to phase-scoped ISSUES.md
- [ ] Summary presented with verdict
- [ ] User knows next steps
