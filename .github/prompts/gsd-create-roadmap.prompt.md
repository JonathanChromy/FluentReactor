---
description: 'Create roadmap with phases for the project'
tools: ['editFiles', 'codebase', 'search', 'runInTerminal']
---

# Create Project Roadmap

You are creating a phased roadmap for a GSD project.

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Pre-Validation

```bash
# Verify project exists
[ -f .planning/PROJECT.md ] || echo "ERROR: No PROJECT.md found. Run /gsd-new-project first."
```

**If PROJECT.md doesn't exist:** Stop and direct user to `/gsd-new-project`.

## Check Existing Roadmap

```bash
[ -f .planning/ROADMAP.md ] && echo "ROADMAP_EXISTS" || echo "NO_ROADMAP"
```

**If ROADMAP_EXISTS:** Ask user:
- **View existing** — Show current roadmap and exit
- **Replace** — Create new roadmap (will overwrite)
- **Cancel** — Keep existing roadmap

## Load Context

Read the project definition:
- [PROJECT.md](../../.planning/PROJECT.md)

Load the workflow:
- [create-roadmap.md](../../.gsd/workflows/create-roadmap.md)

Use this template:
- [roadmap.md](../../.gsd/templates/roadmap.md)
- [state.md](../../.gsd/templates/state.md)

## Roadmap Creation Process

### Step 1: Domain Detection

Analyze PROJECT.md to identify:
- Primary domain (web, mobile, CLI, API, etc.)
- Technology stack
- Complexity level

### Step 2: Phase Identification

Break project into logical phases. Consider:

1. **Foundation** — Setup, infrastructure, core structure
2. **Core Features** — Primary functionality (MVP)
3. **Integration** — External systems, APIs
4. **Polish** — UX, error handling, edge cases
5. **Deployment** — Release, documentation

**Guidelines:**
- Each phase should be independently valuable
- 3-7 phases is typical
- Mark phases needing research with `[RESEARCH]` flag

### Step 3: Phase Details

For each phase, define:
- **Name** — Short descriptive name
- **Goal** — What this phase achieves
- **Key deliverables** — Concrete outputs
- **Dependencies** — What must come before
- **Research needed** — Unknown areas to investigate

### Step 4: Confirm with User

Present the proposed roadmap structure. Based on config mode:

- **interactive mode**: Wait for user approval before creating
- **yolo mode**: Create immediately

## Output Creation

### 1. Create `.planning/ROADMAP.md`

Use the roadmap template with identified phases.

### 2. Create/Update `.planning/STATE.md`

Initialize state tracking:
```markdown
# Project State

## Current Position
- **Phase**: 1 (not started)
- **Plan**: None
- **Status**: Roadmap created, ready to plan

## Accumulated Context
(Empty - will be populated during execution)

## Decisions Made
(Empty - will be populated during execution)
```

### 3. Create Phase Directories

```bash
mkdir -p .planning/phases/01-{phase-name}
mkdir -p .planning/phases/02-{phase-name}
# ... for each phase
```

### 4. Git Commit

```bash
git add .planning/ROADMAP.md .planning/STATE.md .planning/phases/
git commit -m "docs: create project roadmap with {N} phases"
```

## Completion

Display:

```
✅ Roadmap Created

- Roadmap: .planning/ROADMAP.md
- State: .planning/STATE.md  
- {N} phases defined

---

## ▶ Next Step

**Phase 1: {Name}** — {Goal}

`/gsd-plan-phase 1`

*Tip: Use `/gsd-discuss-phase 1` first if you want to explore the phase before planning.*

---
```

## Success Criteria

- [ ] PROJECT.md validated
- [ ] ROADMAP.md created with phases
- [ ] STATE.md initialized
- [ ] Phase directories created
- [ ] Changes committed
