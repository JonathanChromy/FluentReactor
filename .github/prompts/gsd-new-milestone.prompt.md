---
description: 'Create a new milestone with phases for existing project'
tools: ['editFiles', 'codebase', 'search', 'runInTerminal']
---

# New Milestone

You are creating a new milestone for an existing GSD project.

**Milestone name:** ${input:milestoneName:Enter milestone name (e.g., "v2.0 Features")}

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Load Context

Read project files:
- [PROJECT.md](../../.planning/PROJECT.md)
- [ROADMAP.md](../../.planning/ROADMAP.md)

Check for milestones file:
```bash
[ -f .planning/MILESTONES.md ] && cat .planning/MILESTONES.md
```

Load workflow:
- [create-milestone.md](../../.gsd/workflows/create-milestone.md)

## Pre-Calculation

### Determine Next Phase Number

Parse ROADMAP.md to find the highest existing phase number.
Next milestone phases start from `{highest + 1}`.

### Determine Milestone Version

If MILESTONES.md exists, parse to find next version.
Otherwise, start with Milestone 1.

## Milestone Definition

### Gather Phases

Based on the milestone name and project context, define phases:

**Guidelines:**
- 3-7 phases per milestone is typical
- Each phase should be independently valuable
- Consider dependencies between phases
- Mark phases needing research with `[RESEARCH]` flag

### Phase Format

For each phase:
- **Number** — Sequential from calculated start
- **Name** — Short descriptive name
- **Goal** — What this phase achieves
- **Research** — Whether research is needed before planning

### Confirm with User

Based on config mode:
- **interactive mode**: Present phases and wait for approval
- **yolo mode**: Create immediately

## Output Creation

### Update ROADMAP.md

Add new milestone section:

```markdown
---

## Milestone {N}: {Name}

### Phase {X}: {Phase Name}
**Goal:** {goal}
**Status:** Not started
{[RESEARCH] if applicable}

### Phase {X+1}: {Phase Name}
...
```

### Create Phase Directories

```bash
mkdir -p .planning/phases/{XX}-{phase-name}
```

### Update STATE.md

Reset position for new milestone:

```markdown
## Current Position
- **Milestone**: {N}
- **Phase**: {first-phase} (not started)
- **Plan**: None
- **Status**: Milestone created, ready to plan
```

### Git Commit

```bash
git add .planning/ROADMAP.md .planning/STATE.md .planning/phases/
git commit -m "docs: create milestone {N} - {name} with {X} phases"
```

## Completion

```
✅ Milestone Created

- Milestone: {N} - {Name}
- Phases: {X} phases defined
- Starting phase: {first-phase-number}

---

## ▶ Next Step

**Phase {X}: {Name}** — {Goal}

`/gsd-plan-phase {X}`

*Optional: Use `/gsd-discuss-phase {X}` to gather context first*

---
```

## Success Criteria

- [ ] Next phase number calculated correctly
- [ ] Phases defined (3-7 typical)
- [ ] Research flags assigned appropriately
- [ ] ROADMAP.md updated with milestone section
- [ ] Phase directories created
- [ ] STATE.md reset for new milestone
- [ ] Git commit made
- [ ] User knows next steps
