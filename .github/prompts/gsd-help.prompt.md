---
description: 'Show GSD framework reference and available commands'
tools: []
---

# GSD Framework Reference

You are providing help for the **GSD (Get Shit Done)** framework — a hierarchical project planning and execution system optimized for solo agentic development.

## Quick Start

**New project?** Use `/gsd-new-project`

**Existing project?** Check state with `/gsd-progress`

## Core Workflow

```
/gsd-new-project     → Create PROJECT.md with deep context gathering
/gsd-create-roadmap  → Create phased ROADMAP.md from project definition  
/gsd-plan-phase      → Create executable PLAN.md for a specific phase
/gsd-execute-plan    → Execute PLAN.md tasks with atomic commits
/gsd-verify-work     → Run acceptance testing on completed work
/gsd-progress        → Check current position and next steps
```

## All Commands

### Project Setup
| Command | Purpose |
|---------|---------|
| `/gsd-new-project` | Initialize new GSD project with deep context gathering |
| `/gsd-create-roadmap` | Create phased roadmap from PROJECT.md |
| `/gsd-new-iteration` | Start new iteration on existing project |
| `/gsd-import-project` | Import existing project into GSD structure |
| `/gsd-migrate` | Migrate project from older GSD version |

### Planning
| Command | Purpose |
|---------|---------|
| `/gsd-plan-phase` | Create executable PLAN.md for a phase |
| `/gsd-discuss-phase` | Interactive phase exploration (no outputs) |
| `/gsd-research-phase` | Research unknowns before planning |
| `/gsd-split-plan` | Split large plan into smaller chunks |
| `/gsd-replan` | Revise plan based on discoveries |

### Execution
| Command | Purpose |
|---------|---------|
| `/gsd-execute-plan` | Execute PLAN.md with atomic commits |
| `/gsd-handoff` | Create handoff context for session continuity |
| `/gsd-resume` | Resume from handoff after break |

### Verification
| Command | Purpose |
|---------|---------|
| `/gsd-verify-work` | Run acceptance testing |
| `/gsd-qa` | Quality assurance checks |

### Status & Navigation
| Command | Purpose |
|---------|---------|
| `/gsd-progress` | Show current position and next steps |
| `/gsd-status` | Quick status check |
| `/gsd-jump` | Jump to specific plan/phase |

### Issues & Documentation
| Command | Purpose |
|---------|---------|
| `/gsd-log-issue` | Log issue to ISSUES.md |
| `/gsd-help` | Show this help |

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

Use these agents for specialized tasks:

- **@gsd-planner** — Planning and research (read-only, no file edits)
- **@gsd-executor** — Implementation and execution (full tool access)  
- **@gsd-verifier** — Review and verification (read + terminal, no file edits)

## Tips

1. **Start fresh**: Clear context between major operations
2. **Check progress**: Use `/gsd-progress` when returning to a project
3. **Scope control**: Keep plans to 2-3 tasks for quality
4. **Trust the workflow**: Follow the prescribed order

---

*GSD Framework — Get Shit Done*
