---
description: 'Execute a PLAN.md file with atomic commits'
tools: ['editFiles', 'codebase', 'search', 'runInTerminal', 'problems']
---

# Execute Plan

You are executing a PLAN.md file with per-task atomic commits.

**Plan to execute:** ${input:planPath:Enter path to PLAN.md (or leave empty to auto-detect current plan)}

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Pre-Validation

```bash
# Verify GSD project exists
[ -d .planning ] || echo "ERROR: No .planning directory. Run /gsd-new-project first."
```

## Load Context

Load workflow and references:
- [execute-phase.md](../../.gsd/workflows/execute-phase.md)
- [summary.md](../../.gsd/templates/summary.md)
- [checkpoints.md](../../.gsd/references/checkpoints.md)
- [tdd.md](../../.gsd/references/tdd.md)
- [git-integration.md](../../.gsd/references/git-integration.md)

## Plan Detection

If no plan path provided:
1. Read STATE.md for current plan
2. Find the active PLAN.md
3. Confirm: "Executing {plan-path}. Continue?"

If plan path provided:
1. Verify file exists
2. Check if SUMMARY.md already exists (already executed?)
3. If executed, ask: Re-execute, View summary, or Cancel

## Execution Strategy

Analyze the PLAN.md for checkpoints:

- **No checkpoints** → Execute autonomously, full speed
- **Verify checkpoints** → Pause at verification points for user confirmation
- **Decision checkpoints** → Stop for user decisions that affect subsequent tasks

## Execution Process

### For Each Task

1. **Announce** — State which task you're starting
2. **Execute** — Perform the task steps
3. **Verify** — Run the task's verification checks
4. **Commit** — Make atomic commit for this task

### Commit Rules

**Per-Task Commits:**
```bash
# Stage ONLY files modified by this task
git add {specific-file-1}
git add {specific-file-2}
git commit -m "{type}({phase}-{plan}): {task-description}"
```

**Commit Types:**
- `feat` — New feature
- `fix` — Bug fix
- `test` — Adding tests
- `refactor` — Code restructuring
- `perf` — Performance improvement
- `chore` — Maintenance

**NEVER use:**
- `git add .`
- `git add -A`
- `git add src/` (or any broad directory)

**Always stage files individually.**

### Deviation Handling

During execution, handle discoveries:

1. **Auto-fix bugs** — Fix immediately, document in summary
2. **Auto-add critical** — Security/correctness gaps, add and document
3. **Auto-fix blockers** — Can't proceed without fix, do it and document
4. **Ask about architectural** — Major structural changes, STOP and ask user
5. **Log enhancements** — Nice-to-haves, log to ISSUES.md, continue

Only rule 4 requires stopping execution.

## Output Creation

### Create SUMMARY.md

Location: Same directory as PLAN.md, named `{XX}-{YY}-SUMMARY.md`

Include:
- What was accomplished
- Tasks completed with commit hashes
- Deviations from plan (if any)
- Issues discovered
- Verification results

### Update STATE.md

Update:
- Current position (next plan or phase)
- Accumulated context (key decisions, patterns discovered)
- Session log entry

### Update ROADMAP.md

Update phase progress:
- Mark plan as completed
- Update phase status if all plans done

### Final Metadata Commit

```bash
# Stage ONLY planning artifacts
git add .planning/phases/{phase}/{XX}-{YY}-SUMMARY.md
git add .planning/STATE.md
git add .planning/ROADMAP.md
git commit -m "docs({phase}-{plan}): complete {plan-name}"
```

## Completion

Display:

```
✅ Plan Executed

- Tasks completed: {N}
- Commits made: {N+1} (tasks + metadata)
- Summary: .planning/phases/{phase}/{XX}-{YY}-SUMMARY.md

---

## ▶ Next Step

{If more plans in phase}
Continue with next plan:
`/gsd-execute-plan {next-plan-path}`

{If phase complete}
Verify the work:
`/gsd-verify-work`

---
```

## Handoff for Verification

When execution completes, hand off to verification:

> **Handoff to @gsd-verifier**
> 
> Plan execution complete. Ready for acceptance testing.
> - Plan: {path}
> - Summary: {summary-path}

## Success Criteria

- [ ] All tasks executed
- [ ] Each task committed individually
- [ ] SUMMARY.md created with commit hashes
- [ ] STATE.md updated
- [ ] ROADMAP.md updated
- [ ] Metadata committed
- [ ] User informed of next steps
