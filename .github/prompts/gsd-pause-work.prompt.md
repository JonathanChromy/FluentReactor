---
description: 'Create context handoff when pausing work mid-phase'
tools: ['editFiles', 'codebase', 'runInTerminal']
---

# Pause Work

You are creating a context handoff file to preserve work state for seamless session resumption.

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Detect Current Position

Find the current phase directory from most recently modified files:

```bash
ls -lt .planning/phases/*/*.md 2>/dev/null | head -5
```

Extract:
- Current phase
- Current plan
- Current task number

## Gather Handoff State

Collect complete state for handoff:

1. **Current position** — Which phase, which plan, which task
2. **Work completed** — What got done this session
3. **Work remaining** — What's left in current plan/phase
4. **Decisions made** — Key decisions and rationale
5. **Blockers/issues** — Anything stuck
6. **Mental context** — The approach, next steps, "vibe"
7. **Files modified** — What's changed but not committed

Ask the user for clarifications if context is unclear.

## Create Handoff File

Write to `.planning/phases/{XX}-{name}/.continue-here.md`:

```markdown
---
phase: {XX-name}
task: {current-task}
total_tasks: {total}
status: {in_progress|blocked}
last_updated: {timestamp}
---

## Current State
{Where exactly are we? Immediate context}

## Completed Work
- Task 1: {name} - Done
- Task 2: {name} - Done
- Task 3: {name} - In progress, {what's done}

## Remaining Work
- Task 3: {what's left}
- Task 4: Not started
- Task 5: Not started

## Decisions Made
- Decided to use {X} because {reason}
- Chose {approach} over {alternative} because {reason}

## Blockers
- {Blocker 1}: {status/workaround}

## Mental Context
{What were you thinking, the plan, the approach}

## Next Action
Start with: {specific first action when resuming}
```

**Be specific enough for a fresh context to understand immediately.**

## Commit as WIP

```bash
git add .planning/phases/*/.continue-here.md
git commit -m "wip: {phase-name} paused at task {X}/{Y}"
```

## Completion

```
✅ Handoff Created

**Location:** .planning/phases/{XX-name}/.continue-here.md

**Current State:**
- Phase: {XX-name}
- Task: {X} of {Y}
- Status: {in_progress|blocked}
- Committed as WIP

---

To resume: `/gsd-resume-work`

---
```

## Success Criteria

- [ ] .continue-here.md created in correct phase directory
- [ ] All sections filled with specific content
- [ ] Committed as WIP
- [ ] User knows location and how to resume
