---
applyTo: "**/*"
---

# Scope Estimation Standards

Plans must maintain consistent quality from first task to last.

## Quality Degradation

| Context Usage | Quality | Agent State |
|---------------|---------|-------------|
| 0-30% | PEAK | Thorough, comprehensive |
| 30-50% | GOOD | Confident, solid work |
| 50-70% | DEGRADING | Efficiency mode begins |
| 70%+ | POOR | Rushed, minimal |

**Target:** Complete plans within ~50% context usage.

## Task Limits

**Each plan: 2-3 tasks maximum**

| Task Complexity | Tasks/Plan | Context/Task | Total |
|-----------------|------------|--------------|-------|
| Simple (CRUD, config) | 3 | ~10-15% | ~30-45% |
| Complex (auth, payments) | 2 | ~20-30% | ~40-50% |
| Very complex (migrations) | 1-2 | ~30-40% | ~30-50% |

**When in doubt: Default to 2 tasks.**

## When to Split

**Always split:**
- More than 3 tasks
- Multiple subsystems (DB + API + UI)
- Any task with >5 file modifications
- Checkpoint + implementation work

**Consider splitting:**
- Estimated >5 files modified total
- Complex domains (auth, payments)
- Uncertainty about approach

## Splitting Strategies

**By subsystem:** Auth → 01: DB models, 02: API routes, 03: UI components

**By dependency:** Payments → 01: Stripe setup, 02: Subscription logic, 03: Frontend

**By complexity:** Dashboard → 01: Layout shell, 02: Data fetching, 03: Visualization

## Depth Calibration

| Depth | Typical Phases | Plans/Phase | Tasks/Plan |
|-------|----------------|-------------|------------|
| Quick | 3-5 | 1-3 | 2-3 |
| Standard | 5-8 | 3-5 | 2-3 |
| Comprehensive | 8-12 | 5-10 | 2-3 |

**Tasks/plan is CONSTANT at 2-3.** Depth affects plan COUNT, not SIZE.

## Anti-Pattern

**Bad:**
```
Plan: "Complete Authentication System"
Tasks: 8
Result: Tasks 1-3 good, 4-5 degrading, 6-8 rushed
```

**Good:**
```
Plan 1: "Auth Database Models" (2 tasks)
Plan 2: "Auth API Core" (3 tasks)
Plan 3: "Auth UI Components" (2 tasks)
Each: 30-40% context, peak quality
```

## The Rule

**If in doubt, split. Quality over consolidation. Always.**
