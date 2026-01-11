---
description: 'Analyze codebase to produce structured documentation'
tools: ['codebase', 'search', 'editFiles', 'runInTerminal']
---

# Map Codebase

You are analyzing an existing codebase to produce structured documentation.

**Focus area:** ${input:area:Enter specific area to map (e.g., "api", "auth") or leave empty for full codebase}

## When to Use This Command

**Use map-codebase for:**
- Brownfield projects before initialization (understand existing code first)
- Refreshing codebase map after significant changes
- Onboarding to an unfamiliar codebase
- Before major refactoring (understand current state)
- When STATE.md references outdated codebase info

**Skip map-codebase for:**
- Greenfield projects with no code yet (nothing to map)
- Trivial codebases (<5 files)

## Pre-Check

Check if codebase documentation already exists:

```bash
[ -d .planning/codebase ] && echo "CODEBASE_EXISTS" || echo "NO_CODEBASE"
```

**If CODEBASE_EXISTS:** Ask user - Refresh existing or skip?

## Load Context

If GSD project exists, load state:
- [STATE.md](../../.planning/STATE.md)

Load workflow and templates:
- [map-codebase.md](../../.gsd/workflows/map-codebase.md)
- [Templates](../../.gsd/templates/codebase/)

## Analysis Process

### Phase 1: Technology Stack

Analyze for `STACK.md`:
- Languages used
- Frameworks and libraries
- Key dependencies (from package.json, requirements.txt, etc.)
- Build tools and configuration

### Phase 2: Architecture

Analyze for `ARCHITECTURE.md`:
- System design patterns
- Data flow
- Component relationships
- Entry points

### Phase 3: Structure

Analyze for `STRUCTURE.md`:
- Directory layout
- Module organization
- File naming conventions
- Key files and their purposes

### Phase 4: Conventions

Analyze for `CONVENTIONS.md`:
- Code style patterns
- Naming conventions
- Common patterns used
- Error handling approach

### Phase 5: Testing

Analyze for `TESTING.md`:
- Test structure and location
- Testing frameworks used
- Coverage patterns
- Test naming conventions

### Phase 6: Integrations

Analyze for `INTEGRATIONS.md`:
- External APIs
- Databases
- Third-party services
- Configuration management

### Phase 7: Concerns

Analyze for `CONCERNS.md`:
- Technical debt
- Potential risks
- Areas needing attention
- Security considerations

## Output Creation

Create `.planning/codebase/` directory with 7 documents:

```bash
mkdir -p .planning/codebase
```

### Document Structure

Each document follows its template format with:
- Overview section
- Detailed findings
- Key observations
- Recommendations (if applicable)

## Git Commit

```bash
git add .planning/codebase/
git commit -m "docs: map codebase structure and conventions"
```

## Completion

```
✅ Codebase Mapped

Created documentation in .planning/codebase/:
- STACK.md — Languages, frameworks, dependencies
- ARCHITECTURE.md — System design, patterns
- STRUCTURE.md — Directory layout, modules
- CONVENTIONS.md — Code style, patterns
- TESTING.md — Test structure, practices
- INTEGRATIONS.md — APIs, databases, services
- CONCERNS.md — Technical debt, risks

---

## ▶ Next Step

{If new project}
Initialize GSD project:
`/gsd-new-project`

{If existing project}
Check progress:
`/gsd-progress`

---
```

## Success Criteria

- [ ] .planning/codebase/ directory created
- [ ] All 7 codebase documents written
- [ ] Documents follow template structure
- [ ] Key findings captured accurately
- [ ] User knows next steps
