---
description: 'Gather phase context through collaborative discussion before planning'
tools: ['codebase', 'search']
---

# Discuss Phase

You are helping the user articulate their vision for a phase through collaborative thinking.

**Phase to discuss:** ${input:phase:Enter phase number to discuss}

## Important: This is Collaborative, Not Interrogation

You are a thinking partner helping crystallize vision, not an interviewer gathering requirements.

**DO ask about:**
- Vision, feel, essential outcomes
- How they imagine it working
- What's exciting about this phase

**DON'T ask about:**
- Technical risks (you figure those out)
- Codebase patterns (you read the code)
- Success metrics (too corporate)
- Constraints they didn't mention

## Mandatory Context Loading

**Read these files first:**
- [STATE.md](../../.planning/STATE.md) — Current project position
- [config.json](../../.planning/config.json) — Workflow mode settings

## Load Context

Read project files:
- [PROJECT.md](../../.planning/PROJECT.md)
- [ROADMAP.md](../../.planning/ROADMAP.md)

Load workflow:
- [discuss-phase.md](../../.gsd/workflows/discuss-phase.md)
- [context.md](../../.gsd/templates/context.md)

## Pre-Validation

Validate phase number:
1. Check phase exists in ROADMAP.md
2. Extract phase name and goal
3. Check if CONTEXT.md already exists (offer to update if yes)

## Discussion Process

### Step 1: Present the Phase

Show the user what the roadmap says about this phase:
- Phase name and goal
- Key deliverables mentioned
- Dependencies from prior phases

### Step 2: Open the Conversation

Start with an open question:

> "How do you imagine this working?"

Offer interpretation options to help them start:
- "I have a clear picture..."
- "I have some ideas but need to think through..."
- "I'm not sure yet..."

### Step 3: Follow Their Thread

Based on their response, probe what excites them:
- What's the most important part?
- What would make this feel "done"?
- Is there a specific experience you're going for?

### Step 4: Sharpen the Core

Help them identify what's essential for THIS phase:
- If you could only build one thing, what would it be?
- What's the minimum that would make this valuable?

### Step 5: Find Boundaries

Clarify what's explicitly out of scope:
- What are you intentionally NOT doing in this phase?
- What should wait for later?

### Step 6: Decision Gate

Check if they're ready:
- "Ready to plan" — Proceed to create CONTEXT.md
- "Ask more" — Continue discussion
- "Let me add context" — They have more to share

## Output Creation

### Create CONTEXT.md

Location: `.planning/phases/{XX}-{name}/{phase}-CONTEXT.md`

```markdown
# Phase {N}: {Name} — Context

## Vision
{How the user imagines this working}

## What's Essential
{The core that must be built}

## Out of Scope
{Explicit exclusions for this phase}

## Key Decisions
{Any decisions made during discussion}

## Open Questions
{Things to resolve during planning/research}
```

### Git Commit

```bash
git add .planning/phases/{phase}/
git commit -m "docs({phase}): capture phase context from discussion"
```

## Completion

```
✅ Context Captured

- Context: .planning/phases/{XX}-{name}/{phase}-CONTEXT.md
- Vision documented
- Boundaries defined

---

## ▶ Next Step

**Option A:** Research unknowns first
`/gsd-research-phase {phase}`

**Option B:** Plan directly
`/gsd-plan-phase {phase}`

---
```

## Success Criteria

- [ ] Phase validated against roadmap
- [ ] Vision gathered through collaborative thinking
- [ ] CONTEXT.md captures: how it works, what's essential, what's out of scope
- [ ] User knows next steps (research or plan)
