# GSD Framework Instructions

You are working with the **GSD (Get Shit Done)** framework — a hierarchical project planning and execution system optimized for solo agentic development.

## Mandatory Context Loading

**Before ANY GSD operation, read these files:**
- [STATE.md](.planning/STATE.md) — Current project position and accumulated context
- [config.json](.planning/config.json) — Workflow mode and gate settings

If these files don't exist and the user invokes a GSD command, guide them to initialize with `/gsd-new-project`.

## Core Principles

### Solo Developer + Agent
- No teams, stakeholders, or ceremonies
- User is the visionary/product owner
- You are the builder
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
- One final metadata commit per plan: `docs({phase}-{plan}): complete [plan-name]`

**Never use:** `git add .` or `git add -A` — stage files individually.

## Mode Handling

Read [config.json](.planning/config.json) and check `mode`:

- **interactive**: Pause at each gate for user confirmation
- **yolo**: Auto-approve all confirmations, execute continuously

Respect the `gates` object for specific confirmation points.

## GSD Workflow

The typical flow:
1. `/gsd-new-project` — Initialize project with deep context gathering
2. `/gsd-create-roadmap` — Create phased roadmap from PROJECT.md
3. `/gsd-plan-phase` — Create executable PLAN.md for a phase
4. `/gsd-execute-plan` — Execute tasks with per-task commits
5. `/gsd-verify-work` — User acceptance testing
6. `/gsd-progress` — Check current position and next steps

Use `/gsd-help` for complete command reference.

## Agent Selection

- **@gsd-planner** — Planning and research (read-only, no file edits)
- **@gsd-executor** — Implementation and execution (full tool access)
- **@gsd-verifier** — Review and verification (read + terminal, no file edits)

Use handoffs to transition between agents in staged workflows.

## File References

Use Markdown links to reference files:
```markdown
Read these files for context:
- [PROJECT.md](.planning/PROJECT.md)
- [ROADMAP.md](.planning/ROADMAP.md)
- [STATE.md](.planning/STATE.md)
```

## Project Structure

GSD projects use this structure:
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

## Reference Documentation

- [GSD Principles](../.gsd/references/principles.md)
- [Plan Format](../.gsd/references/plan-format.md)
- [Git Integration](../.gsd/references/git-integration.md)
- [TDD Approach](../.gsd/references/tdd.md)
- [Checkpoints](../.gsd/references/checkpoints.md)
