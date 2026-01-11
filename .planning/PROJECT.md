# FluentReactor

## What This Is

A dynamic, JSON-configured React frontend framework for rapidly building consistent, high-quality UX forms using Microsoft Fluent 2 design components. Designed for both software engineers and AI coding agents to efficiently create and maintain application screens through a structured widget library and declarative configuration.

## Core Value

Enable rapid creation of enterprise-quality forms and screens through JSON configuration that's equally intuitive for humans and AI agents.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Widget library wrapping Fluent 2 components with consistent JSON configuration interface
- [ ] JSON-driven page/view renderer supporting layout, navigation, and form fields
- [ ] Grid and layout system for structured form field placement
- [ ] Navigation configuration (top nav, side nav, breadcrumbs)
- [ ] Pivot/tab configuration for multi-section forms
- [ ] Form field configuration with validation, labels, and state management
- [ ] GraphQL integration for data fetching and mutations
- [ ] Internal API support for widget-to-widget and page-to-page communication
- [ ] External API/service integration patterns

### Out of Scope

- Backend implementation — this is a frontend framework (GraphQL backend assumed)
- Native mobile — web/React only for MVP

## Context

**Design System:** Microsoft Fluent 2 (https://fluent2.microsoft.design/)
- Modern, accessible, enterprise-ready components
- React implementation available via @fluentui/react-components

**Target Users:**
- Software engineers building application screens
- AI coding agents (Claude, Copilot, etc.) generating UI configurations
- Both need predictable, well-documented JSON schema

**Architecture Approach:**
- Widget = atomic Fluent component wrapper with standardized config
- Page = JSON configuration referencing widgets + layout rules
- Theme = configurable appearance (including dark mode)

**AI Acceleration Goal:**
- Structured JSON = predictable for AI generation
- Clear widget catalog = easy for AI to select appropriate components
- Consistent patterns = fewer hallucinations, better quality output

## Constraints

- **Tech Stack**: TypeScript + React + GraphQL — modern, type-safe, widely understood
- **Design System**: Fluent 2 — enterprise standard, accessibility built-in
- **Configuration Format**: JSON — universal, parseable by both humans and AI

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Fluent 2 over custom design system | Enterprise-ready, accessible, maintained by Microsoft | — Pending |
| JSON configuration over code | Easier for AI agents, declarative, portable | — Pending |
| Widget abstraction layer | Decouple from Fluent internals, enable custom widgets | — Pending |

---
*Last updated: 2026-01-09 after project initialization*