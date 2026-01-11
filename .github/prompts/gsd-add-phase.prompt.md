---
description: 'Add a new phase to the end of current milestone'
tools: ['editFiles', 'codebase', 'runInTerminal']
---

# Add Phase

You are adding a new phase to the end of the current milestone.

**Phase description:** ${input:description:Enter phase description (e.g., "Add authentication system")}

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [ROADMAP.md](../../.planning/ROADMAP.md) — Current roadmap

## Pre-Validation

Check roadmap exists:

```bash
[ -f .planning/ROADMAP.md ] || echo "ERROR: No roadmap found. Run /gsd-create-roadmap first."
```

## Parse Current Milestone

From ROADMAP.md:

1. Find the current milestone section
2. Identify all existing phases
3. Find the highest integer phase number
4. Calculate next phase number: `{highest} + 1`

**Note:** Ignore decimal phases (like 4.1, 4.2) — those are inserted phases.

## Generate Phase Slug

Convert description to kebab-case:

```
"Add authentication" → "add-authentication"
"Fix critical performance issues" → "fix-critical-performance-issues"
```

Phase directory: `{two-digit-phase}-{slug}`
Example: `07-add-authentication`

## Create Phase Directory

```bash
mkdir -p .planning/phases/{phase-num}-{slug}
```

## Update Roadmap

Add new phase entry to ROADMAP.md at end of current milestone:

```markdown
### Phase {N}: {Description}

**Goal:** [To be planned]
**Depends on:** Phase {N-1}
**Plans:** 0 plans

Plans:
- [ ] TBD (run /gsd-plan-phase {N} to break down)

**Details:**
[To be added during planning]
```

**Preserve** all existing content exactly (formatting, spacing, other phases).

## Update STATE.md

Under "Accumulated Context" add entry:

```markdown
### Roadmap Evolution
- Phase {N} added: {description}
```

If "Roadmap Evolution" section doesn't exist, create it.

## Completion

```
✅ Phase Added

**Phase {N}: {description}**
- Directory: .planning/phases/{phase-num}-{slug}/
- Status: Not planned yet

Roadmap updated: .planning/ROADMAP.md
State updated: .planning/STATE.md

---

## ▶ Next Step

Plan the new phase:

`/gsd-plan-phase {N}`

---
```

## Anti-Patterns

- ❌ Don't modify phases outside current milestone
- ❌ Don't renumber existing phases
- ❌ Don't use decimal numbering (that's for inserting between phases)
- ❌ Don't create plans yet (that's /gsd-plan-phase)

## Success Criteria

- [ ] Phase directory created
- [ ] Roadmap updated with new phase entry
- [ ] STATE.md updated with roadmap evolution note
- [ ] New phase appears at end of current milestone
- [ ] Next phase number calculated correctly
- [ ] User informed of next steps
