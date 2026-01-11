---
description: 'Resume work from previous session with context restoration'
tools: ['codebase', 'search', 'runInTerminal']
---

# Resume Work

You are restoring project context and resuming work from a previous session.

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Load Workflow

- [resume-project.md](../../.gsd/workflows/resume-project.md)

## Pre-Validation

### Check Project Exists

```bash
[ -d .planning ] && echo "GSD_EXISTS" || echo "NO_GSD"
```

If NO_GSD:
```
No GSD project found.

Run `/gsd-new-project` to start a new project.
```

### Check Required Files

```bash
[ -f .planning/STATE.md ] && echo "STATE_EXISTS" || echo "NO_STATE"
[ -f .planning/ROADMAP.md ] && echo "ROADMAP_EXISTS" || echo "NO_ROADMAP"
```

If missing files, inform user what's needed.

## Context Restoration

### Load State

Read STATE.md for:
- Current phase and plan
- Accumulated context
- Recent decisions
- Session history

### Check for Checkpoints

Look for `.continue-here` files that mark pause points:
```bash
find .planning -name ".continue-here" 2>/dev/null
```

### Check for Incomplete Work

Find PLAN.md files without matching SUMMARY.md:
```bash
# Plans without summaries indicate incomplete work
```

## Status Presentation

Present visual status:

```
# {Project Name} — Resuming

**Last Session:** {date from STATE.md}
**Position:** Phase {N}, Plan {M}

## Recent Context
{Key decisions and accumulated context from STATE.md}

## Incomplete Work
{Any plans started but not completed}

## Checkpoint Found
{If .continue-here exists, show its contents}
```

## Route to Next Action

Based on what's found:

### If Checkpoint Exists

```
---

## ▶ Resume from Checkpoint

Found checkpoint at: {path}

{Checkpoint contents/instructions}

Ready to continue?

---
```

### If Incomplete Plan Exists

```
---

## ▶ Resume Incomplete Plan

**{plan-path}** was started but not completed.

`/gsd-execute-plan {plan-path}`

---
```

### If At Clean State

```
---

## ▶ Continue Where You Left Off

**Phase {N}: {Name}** — {status}

`/gsd-progress` — See full status and next steps

---
```

## Update Session Continuity

After resuming, update STATE.md with new session marker:

```markdown
## Session Log
- {date}: Resumed from previous session
```

## Success Criteria

- [ ] Project existence verified
- [ ] STATE.md loaded or reconstructed
- [ ] Checkpoints detected if present
- [ ] Incomplete work identified
- [ ] Visual status presented
- [ ] Context-aware next action offered
- [ ] Session continuity maintained
