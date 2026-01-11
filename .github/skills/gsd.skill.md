---
name: gsd
description: Get Shit Done framework for project planning and execution
tools:
  - codebase
  - search
  - editFiles
  - runInTerminal
  - fetch
  - problems
---

# GSD Skill

The **GSD (Get Shit Done)** framework is a hierarchical project planning and execution system optimized for solo agentic development.

## Core Principles

### Solo Developer + Agent
- No teams, stakeholders, or ceremonies
- User is the visionary/product owner
- Agent is the builder
- Estimate effort in execution time, not human dev time

### Plans ARE Prompts
- PLAN.md files are executable prompts, not documentation
- They contain objective, context, tasks, and success criteria
- When planning, you are writing the prompt that will execute

### Scope Control
Quality degrades as context fills:
- 0-30% context: Peak quality
- 30-50% context: Good quality
- 50%+ context: Degrading quality

**Solution:** 2-3 tasks per plan maximum. Split larger work into multiple plans.

### Agent Automates Everything
If you CAN do it via terminal or tools, you MUST do it:
- Deploy via CLI commands
- Create resources via CLI/API
- Run builds and tests
- Write and modify files

Checkpoints are ONLY for:
- **Verification** — User confirms your work (visual, UX)
- **Decision** — User makes implementation choice

### Deviation Rules
During execution, handle discoveries automatically:
1. **Auto-fix bugs** — Fix immediately, document
2. **Auto-add critical** — Security/correctness gaps, add immediately
3. **Auto-fix blockers** — Can't proceed, fix immediately
4. **Ask about architectural** — Major structural changes, STOP and ask
5. **Log enhancements** — Nice-to-haves, log to ISSUES.md, continue

### Atomic Commits
Each task gets its own commit immediately after completion:
- Format: `{type}({phase}-{plan}): {task-description}`
- Types: feat, fix, test, refactor, perf, chore, docs
- One final metadata commit per plan

**Never use:** `git add .` or `git add -A` — stage files individually.

## Workflow

The typical GSD flow:

1. `/gsd-new-project` — Initialize project with deep context gathering
2. `/gsd-create-roadmap` — Create phased roadmap from PROJECT.md
3. `/gsd-plan-phase` — Create executable PLAN.md for a phase
4. `/gsd-execute-plan` — Execute tasks with per-task commits
5. `/gsd-verify-work` — User acceptance testing
6. `/gsd-progress` — Check current position and next steps

## Project Structure

```
.planning/
├── PROJECT.md          # Core project definition
├── ROADMAP.md          # Phased roadmap
├── STATE.md            # Current position and context
├── config.json         # Workflow configuration
├── ISSUES.md           # Logged issues and enhancements
└── phases/
    └── XX-name/
        ├── DISCOVERY.md      # Phase discovery (optional)
        ├── XX-YY-PLAN.md     # Executable plans
        └── XX-YY-SUMMARY.md  # Execution summaries
```

## Workflow Modes

Set in `.planning/config.json`:

- **interactive**: Pause at each gate for confirmation
- **yolo**: Auto-approve, execute continuously

## Agent Selection

- **@gsd-planner** — Planning and research (read-only)
- **@gsd-executor** — Implementation and execution (full access)
- **@gsd-verifier** — Review and verification (read + terminal)

## Available Prompts

### Core (P0)
- `/gsd-help` — Show framework reference
- `/gsd-new-project` — Initialize new project
- `/gsd-create-roadmap` — Create phased roadmap
- `/gsd-plan-phase` — Create PLAN.md for phase
- `/gsd-execute-plan` — Execute plan with commits
- `/gsd-progress` — Check status and next steps
- `/gsd-verify-work` — Run acceptance testing

### Planning (P1)
- `/gsd-discuss-phase` — Collaborative phase exploration
- `/gsd-research-phase` — Research before planning
- `/gsd-new-milestone` — Create new milestone
- `/gsd-plan-fix` — Plan fixes for UAT issues
- `/gsd-resume-work` — Resume from previous session

### Utility (P2)
- `/gsd-pause-work` — Create handoff for pause
- `/gsd-map-codebase` — Analyze existing codebase
- `/gsd-add-phase` — Add phase to end of milestone
- `/gsd-insert-phase` — Insert urgent phase (decimal)
- `/gsd-consider-issues` — Triage deferred issues
