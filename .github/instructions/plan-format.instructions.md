---
applyTo: "**/*.md"
---

# Plan Format Standards

When creating or modifying PLAN.md files in `.planning/phases/`, follow these format rules.

## Plan Naming
- Format: `{phase}-{plan}-PLAN.md` (e.g., `01-02-PLAN.md` for Phase 1, Plan 2)
- Summary files: `{phase}-{plan}-SUMMARY.md`

## Required Sections

Every PLAN.md must have:

1. **Frontmatter** with `phase`, `type`, and optionally `domain`
2. **Objective** — What and why
3. **Context** — Files to read (Markdown links)
4. **Tasks** — 2-3 maximum, each with name, files, action, verify, done
5. **Verification** — Overall completion checks
6. **Success Criteria** — Measurable outcomes
7. **Output** — SUMMARY.md specification

## Task Types

```markdown
<task type="auto">          <!-- Execute without stopping -->
<task type="checkpoint:human-verify">   <!-- User verifies output -->
<task type="checkpoint:decision">       <!-- User makes choice -->
<task type="checkpoint:human-action">   <!-- Manual step required (rare) -->
```

## Task Anatomy

Every task needs:
- **name**: Action-oriented description
- **files**: Exact paths to create/modify
- **action**: Specific implementation with pitfalls to avoid and WHY
- **verify**: Executable command or check
- **done**: Measurable acceptance criteria

## Context References

Use Markdown links:
```markdown
<context>
Read these files for context:
- [PROJECT.md](.planning/PROJECT.md)
- [ROADMAP.md](.planning/ROADMAP.md)
- [relevant.ts](src/path/to/relevant.ts)
</context>
```

## Scope Rules

- **2-3 tasks maximum per plan**
- Target ~50% context usage
- Split larger work into multiple plans (01-01, 01-02, etc.)

## TDD Plans

Features warranting TDD get dedicated plans with `type: tdd` frontmatter.
See [tdd.md](../../.gsd/references/tdd.md) for TDD plan structure.
