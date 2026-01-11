---
description: 'Research how to implement a phase before planning'
tools: ['codebase', 'search', 'fetch', 'runInTerminal']
---

# Research Phase

You are performing comprehensive research on HOW to implement a phase.

**Phase to research:** ${input:phase:Enter phase number to research}

## When to Use This Command

**Use research-phase for:**
- 3D graphics (Three.js, WebGL, procedural generation)
- Game development (physics, collision, AI, procedural content)
- Audio/music (Web Audio API, DSP, synthesis)
- Shaders (GLSL, Metal, ISF)
- ML/AI integration (model serving, inference, pipelines)
- Real-time systems (WebSockets, WebRTC, sync)
- Specialized frameworks with active ecosystems
- Any domain where "how do experts do this" matters

**Skip research-phase for:**
- Standard web dev (auth, CRUD, REST APIs)
- Well-known patterns (forms, validation, testing)
- Simple integrations (Stripe, SendGrid with clear docs)
- Commodity features handled well by general knowledge

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Load Context

Read project files:
- [PROJECT.md](../../.planning/PROJECT.md)
- [ROADMAP.md](../../.planning/ROADMAP.md)

Check for phase context (from `/gsd-discuss-phase`):
```bash
ls .planning/phases/*-*/*-CONTEXT.md 2>/dev/null
```

Load workflow and references:
- [research-phase.md](../../.gsd/workflows/research-phase.md)
- [research.md](../../.gsd/templates/research.md)

## Pre-Validation

1. Validate phase number argument
2. Check phase exists in ROADMAP.md
3. Extract phase description and goals
4. Check if RESEARCH.md already exists (offer to update or use existing)

## Research Process

### Step 1: Identify Knowledge Gaps

Analyze the phase to identify:
- What domain knowledge is needed?
- What libraries/frameworks might apply?
- What architectural patterns are relevant?
- What are the unknown unknowns?

### Step 2: Determine Research Domains

Categories to investigate:
- **Architecture** — How should this be structured?
- **Ecosystem** — What libraries exist for this?
- **Patterns** — What approaches do experts use?
- **Pitfalls** — What problems do people commonly hit?

### Step 3: Execute Research

Use available tools:
- Fetch official documentation
- Search for best practices
- Look for example implementations
- Find ecosystem comparisons

### Step 4: Cross-Verify Findings

For each finding:
- Verify against authoritative sources
- Check for version compatibility
- Confirm approach is current/maintained
- Note any conflicting recommendations

### Step 5: Synthesize Actionable Knowledge

Distill research into:
- Recommended stack/libraries
- Architecture patterns to follow
- Things NOT to hand-roll (use existing)
- Common pitfalls to avoid

## Output Creation

### Create RESEARCH.md

Location: `.planning/phases/{XX}-{name}/{phase}-RESEARCH.md`

```markdown
# Phase {N}: {Name} — Research

## Domain
{What domain/ecosystem was researched}

## Recommended Stack
{Libraries and tools to use}

| Component | Recommendation | Why |
|-----------|---------------|-----|
| {area} | {library} | {rationale} |

## Architecture Patterns
{How to structure this}

## What NOT to Hand-Roll
{Use existing solutions for these}

## Common Pitfalls
{Problems to avoid}

## Key Insights
{Important learnings from research}

## Sources
{Where this information came from}
```

### Git Commit

```bash
git add .planning/phases/{phase}/
git commit -m "docs({phase}): research findings for phase implementation"
```

## Completion

```
✅ Research Complete

- Research: .planning/phases/{XX}-{name}/{phase}-RESEARCH.md
- Stack recommendations documented
- Pitfalls identified

---

## ▶ Next Step

Plan the phase with research context:

`/gsd-plan-phase {phase}`

---
```

## Success Criteria

- [ ] Phase validated against roadmap
- [ ] Domain/ecosystem identified
- [ ] Comprehensive research executed
- [ ] Findings cross-verified with authoritative sources
- [ ] RESEARCH.md created with ecosystem knowledge
- [ ] Standard stack/libraries identified
- [ ] Architecture patterns documented
- [ ] Common pitfalls catalogued
- [ ] What NOT to hand-roll is clear
