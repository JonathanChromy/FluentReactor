---
description: 'Create detailed execution plan for a phase'
tools: ['editFiles', 'codebase', 'search', 'fetch', 'runInTerminal']
---

# Plan Phase

You are creating an executable PLAN.md for a project phase.

**Phase to plan:** ${input:phase:Enter phase number (or leave empty for next unplanned phase)}

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position and accumulated context
- [config.json](../../.planning/config.json) — Workflow mode settings

## Pre-Validation

Check that GSD project exists:
```bash
[ -d .planning ] || echo "ERROR: No .planning directory. Run /gsd-new-project first."
[ -f .planning/ROADMAP.md ] || echo "ERROR: No ROADMAP.md. Run /gsd-create-roadmap first."
```

## Load Context

Read project files:
- [PROJECT.md](../../.planning/PROJECT.md)
- [ROADMAP.md](../../.planning/ROADMAP.md)

Load workflow and references:
- [plan-phase.md](../../.gsd/workflows/plan-phase.md)
- [phase-prompt.md](../../.gsd/templates/phase-prompt.md)
- [plan-format.md](../../.gsd/references/plan-format.md)
- [scope-estimation.md](../../.gsd/references/scope-estimation.md)
- [checkpoints.md](../../.gsd/references/checkpoints.md)
- [tdd.md](../../.gsd/references/tdd.md)

Check for phase context (from `/gsd-discuss-phase`):
```bash
ls .planning/phases/*-*/CONTEXT.md 2>/dev/null
```

Check for codebase documentation:
```bash
ls .planning/codebase/ 2>/dev/null
```

## Phase Detection

If no phase number provided:
1. Read ROADMAP.md
2. Read STATE.md for current position
3. Find next unplanned phase (no PLAN.md exists)
4. Confirm with user: "Planning Phase {N}: {Name}. Continue?"

If phase number provided:
1. Validate phase exists in ROADMAP.md
2. Check if plan already exists
3. If exists, ask: Replace, View existing, or Cancel

## Planning Process

### Step 1: Discovery

Based on phase type, perform appropriate discovery:

**Level 0 - Structure Discovery** (always)
- Map relevant files and directories
- Identify key entry points

**Level 1 - Pattern Discovery** (for code changes)
- Identify coding patterns in use
- Find similar implementations to reference

**Level 2 - Integration Discovery** (for integrations)
- Map external touchpoints
- Identify API contracts

**Level 3 - Domain Discovery** (for new domains)
- Research domain concepts
- Identify best practices

### Step 2: Task Breakdown

Break the phase into specific, executable tasks:

**Guidelines:**
- 2-3 tasks per plan maximum (scope control)
- Each task should be completable in one focused session
- Tasks must be specific enough to execute without ambiguity
- Include verification steps for each task

**Task Format:**
```markdown
### Task N: {Description}

**Objective:** What this task accomplishes

**Steps:**
1. Specific action
2. Specific action
3. ...

**Verification:**
- [ ] Check 1
- [ ] Check 2

**Commit:** `{type}({phase}-{plan}): {description}`
```

### Step 3: Scope Check

Estimate total execution time. Reference [scope-estimation.md](../../.gsd/references/scope-estimation.md).

**If > 50% context window expected:**
- Split into multiple PLAN.md files
- Each plan: XX-YY-PLAN.md (XX=phase, YY=plan number)
- Ensure clean handoff between plans

### Step 4: TDD Consideration

Check if TDD applies (reference [tdd.md](../../.gsd/references/tdd.md)):
- New functionality → Tests first
- Bug fixes → Regression test first
- Refactoring → Ensure coverage exists

## Output Creation

### Create PLAN.md

Location: `.planning/phases/{XX}-{name}/{XX}-{YY}-PLAN.md`

Use the phase-prompt template structure:
- Objective
- Context references
- Tasks with steps and verification
- Success criteria
- Output summary

### Update STATE.md

Update current position:
```markdown
## Current Position
- **Phase**: {N}
- **Plan**: {XX-YY}
- **Status**: Planned, ready to execute
```

### Git Commit

```bash
git add .planning/phases/{phase}/
git add .planning/STATE.md
git commit -m "docs({phase}): create plan {XX-YY} - {brief description}"
```

## Completion

Display:

```
✅ Plan Created

- Plan: .planning/phases/{XX}-{name}/{XX}-{YY}-PLAN.md
- Tasks: {N} tasks defined
- Estimated scope: {size}

---

## ▶ Next Step

Execute the plan:

`/gsd-execute-plan`

*Review the plan first if you want to adjust scope or approach.*

---
```

## Success Criteria

- [ ] Phase validated in ROADMAP.md
- [ ] Discovery performed (appropriate level)
- [ ] Tasks broken down with clear steps
- [ ] Scope within limits (or split into multiple plans)
- [ ] TDD approach considered
- [ ] PLAN.md created with executable structure
- [ ] STATE.md updated
- [ ] Changes committed
