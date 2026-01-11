---
applyTo: "**/*"
---

# Git Integration Standards

Follow these git conventions when working on GSD projects.

## Commit Strategy

**Commit outcomes, not process.** Git log should read like a changelog.

### Per-Task Commits

Each completed task gets its own commit:
```
{type}({phase}-{plan}): {task-description}

- Key change 1
- Key change 2
- Key change 3
```

**Types:**
- `feat` — New feature/functionality
- `fix` — Bug fix
- `test` — Test-only (TDD RED phase)
- `refactor` — Code cleanup (TDD REFACTOR phase)
- `perf` — Performance improvement
- `chore` — Dependencies, config, tooling
- `docs` — Documentation

### Plan Completion Commit

After all tasks, one metadata commit:
```
docs({phase}-{plan}): complete [plan-name] plan

Tasks completed: N/N
- Task 1 name
- Task 2 name
- Task 3 name

SUMMARY: .planning/phases/XX-name/{phase}-{plan}-SUMMARY.md
```

## Staging Rules

**NEVER use:**
- `git add .`
- `git add -A`
- `git add src/`

**ALWAYS stage files individually:**
```bash
git add src/api/auth.ts
git add src/types/user.ts
```

## What to Commit

| Event | Commit? |
|-------|---------|
| Project initialization | YES |
| Task completion | YES |
| Plan completion (metadata) | YES |
| PLAN.md creation | NO (commit with plan completion) |
| DISCOVERY.md creation | NO (intermediate) |
| RESEARCH.md creation | NO (intermediate) |

## Commit Log Example

```
1a2b3c docs(04-01): complete checkout flow plan
4d5e6f feat(04-01): add webhook signature verification
7g8h9i feat(04-01): implement payment session creation
0j1k2l feat(04-01): create checkout page component
```

Each plan produces 3-4 commits: 2-3 task commits + 1 metadata commit.
