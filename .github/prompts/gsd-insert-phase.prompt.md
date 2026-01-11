---
description: 'Insert urgent work as decimal phase between existing phases'
tools: ['editFiles', 'codebase', 'runInTerminal']
---

# Insert Phase

You are inserting a decimal phase for urgent work that must be completed between existing phases.

**After phase:** ${input:after:Enter phase number to insert after (e.g., "4")}
**Description:** ${input:description:Enter phase description (e.g., "Fix critical auth bug")}

## When to Use This vs Add Phase

- **insert-phase**: Urgent work that must happen between existing phases (uses decimals: 4.1, 4.2)
- **add-phase**: Planned work at the end of milestone (uses integers: 5, 6, 7)

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [ROADMAP.md](../../.planning/ROADMAP.md) — Current roadmap

## Pre-Validation

### Verify Target Phase Exists

Search ROADMAP.md for "### Phase {after}:" heading.

If not found:
```
ERROR: Phase {after} not found in roadmap
Available phases: {list}
```

### Find Existing Decimals

Search for existing decimal phases after target:
- Phase 4 with no decimals → next is 4.1
- Phase 4 with 4.1 → next is 4.2
- Phase 4 with 4.1, 4.2 → next is 4.3

## Generate Phase Slug

Convert description to kebab-case:

```
"Fix critical auth bug" → "fix-critical-auth-bug"
```

Phase directory: `{decimal-phase}-{slug}`
Example: `4.1-fix-critical-auth-bug`

## Create Phase Directory

```bash
mkdir -p .planning/phases/{decimal-phase}-{slug}
```

## Update Roadmap

Insert new phase entry immediately after Phase {after}'s content:

```markdown
### Phase {decimal}: {Description} (INSERTED)

**Goal:** [Urgent work - to be planned]
**Depends on:** Phase {after}
**Plans:** 0 plans

Plans:
- [ ] TBD (run /gsd-plan-phase {decimal} to break down)

**Details:**
[To be added during planning]
```

The "(INSERTED)" marker identifies decimal phases as urgent insertions.

**Preserve** all existing content exactly.

## Update STATE.md

Under "Accumulated Context" → "Roadmap Evolution" add:

```markdown
- Phase {decimal} inserted after Phase {after}: {description} (URGENT)
```

## Completion

```
✅ Phase Inserted

**Phase {decimal}: {description}**
- Directory: .planning/phases/{decimal}-{slug}/
- Status: Not planned yet
- Marker: (INSERTED) - indicates urgent work

---

## ▶ Next Step

Plan the urgent phase:

`/gsd-plan-phase {decimal}`

*Review insertion impact: Check if Phase {next-integer} dependencies still make sense*

---
```

## Anti-Patterns

- ❌ Don't use for planned work at end of milestone (use /gsd-add-phase)
- ❌ Don't insert before Phase 1 (decimal 0.1 makes no sense)
- ❌ Don't renumber existing phases
- ❌ Don't modify the target phase content

## Success Criteria

- [ ] Phase directory created
- [ ] Roadmap updated with (INSERTED) marker
- [ ] Phase in correct position (after target, before next integer)
- [ ] STATE.md updated with evolution note
- [ ] Decimal calculated correctly based on existing decimals
- [ ] User informed of dependency implications
