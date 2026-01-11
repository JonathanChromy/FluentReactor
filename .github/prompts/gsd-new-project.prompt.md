---
description: 'Initialize a new GSD project with deep context gathering'
tools: ['editFiles', 'codebase', 'search', 'fetch', 'runInTerminal']
---

# Initialize New GSD Project

You are initializing a new **GSD (Get Shit Done)** project with deep context gathering.

## Mandatory Pre-Check

First, check if a GSD project already exists:

```
Check for .planning/PROJECT.md
```

**If exists:** Stop and inform user. Suggest `/gsd-progress` to see current state or ask if they want to start fresh (which will overwrite).

**If not exists:** Continue with initialization.

## Load Templates

Use these templates:
- [project.md](../../.gsd/templates/project.md)
- [config.json](../../.gsd/templates/config.json)

## Context Gathering Process

### Phase 1: Understand the Vision

Ask the user about their project. Gather:

1. **What** are you building? (product/tool/system)
2. **Why** are you building it? (problem being solved)
3. **Who** is it for? (target user/audience)
4. **What does success look like?** (key outcomes)

### Phase 2: Technical Context

Gather technical details:

1. **Tech stack** — Languages, frameworks, platforms
2. **Constraints** — Time, resources, dependencies
3. **Existing code** — Is this greenfield or existing codebase?
4. **Integrations** — External systems, APIs, services

### Phase 3: Scope & Boundaries

Clarify scope:

1. **Must have** — Critical features for MVP
2. **Nice to have** — Future enhancements
3. **Out of scope** — Explicit exclusions
4. **Known risks** — Technical or domain unknowns

## Workflow Mode Selection

Ask user to choose workflow mode:

- **interactive** — Pause at each gate for confirmation (recommended for new users)
- **yolo** — Auto-approve, execute continuously (for experienced users)

## Output Creation

Create these files:

### 1. `.planning/PROJECT.md`
Use the project template with gathered context.

### 2. `.planning/config.json`
```json
{
  "mode": "{selected_mode}",
  "created": "{timestamp}",
  "version": "2.0",
  "gates": {
    "phase_complete": true,
    "plan_approval": true,
    "deployment": true
  }
}
```

### 3. Initialize Git (if not already)
```bash
git init  # if needed
git add .planning/PROJECT.md .planning/config.json
git commit -m "chore: initialize GSD project"
```

## Completion

After creating files, display:

```
✅ GSD Project Initialized

Created:
- .planning/PROJECT.md — Project definition
- .planning/config.json — Workflow configuration ({mode} mode)

---

## ▶ Next Step

Create your roadmap:

`/gsd-create-roadmap`

This will break your project into executable phases.

---
```

## Success Criteria

- [ ] User vision and goals captured
- [ ] Technical context documented
- [ ] Scope boundaries defined
- [ ] PROJECT.md created with complete context
- [ ] config.json created with selected mode
- [ ] Initial commit made
