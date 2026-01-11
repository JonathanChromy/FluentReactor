---
applyTo: "**/*"
---

# TDD Standards

Use Test-Driven Development when the work benefits from it — pragmatism over dogma.

## When to Use TDD

**TDD candidates (create dedicated TDD plan):**
- Business logic with defined inputs/outputs
- API endpoints and handlers
- Data transformations and parsing
- Validation rules
- Algorithms with testable behavior

**Skip TDD (use standard plan):**
- UI layout and styling
- Configuration changes
- Glue code with no logic
- One-off scripts

**Decision heuristic:** Can you write `expect(fn(input)).toBe(output)` before writing `fn`?
- Yes → Create TDD plan
- No → Standard plan, add tests after if needed

## TDD Plan Structure

Each TDD plan implements ONE feature through RED-GREEN-REFACTOR:

```markdown
---
phase: XX-name
plan: NN
type: tdd
---

<feature>
  <name>Feature name</name>
  <files>source file, test file</files>
  <behavior>Expected behavior with input → output cases</behavior>
  <implementation>How to implement once tests pass</implementation>
</feature>
```

## RED-GREEN-REFACTOR Cycle

1. **RED** — Write failing test
   - Create test describing expected behavior
   - Run tests — MUST fail
   - Commit: `test({phase}-{plan}): add failing test for [feature]`

2. **GREEN** — Implement to pass
   - Write minimal code to pass test
   - Run tests — MUST pass
   - Commit: `feat({phase}-{plan}): implement [feature]`

3. **REFACTOR** (if needed)
   - Clean up implementation
   - Run tests — MUST still pass
   - Commit: `refactor({phase}-{plan}): clean up [feature]`

## Why Dedicated TDD Plans

TDD requires 2-3 execution cycles (RED → GREEN → REFACTOR), each with file reads, test runs, and debugging. This consumes 40-50% context for a single feature.

Dedicated plans ensure:
- Fresh context for each feature
- Peak quality throughout cycle
- Proper atomic commits

## Good Tests

- **Test behavior, not implementation** — Tests should survive refactors
- **One concept per test** — Separate tests for valid/invalid/edge cases
- **Descriptive names** — "should reject empty email" not "test1"
- **No implementation details** — Test public API only
