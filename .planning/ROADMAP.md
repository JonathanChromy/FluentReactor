# Roadmap: FluentReactor

## Overview

Build a JSON-configured React frontend framework leveraging Microsoft Fluent 2 components. Starting with project scaffolding and core widget architecture, progressing through layout systems, form configuration, navigation, and API integration, culminating in theming and documentation for both human engineers and AI agents.

## Domain Expertise

None (greenfield React/TypeScript project)

## Phases

- [x] **Phase 1: Foundation** - Project scaffold, Fluent 2 setup, widget architecture
- [x] **Phase 2: Core Widgets** - Base widget library wrapping Fluent 2 components
- [x] **Phase 3: Layout System** - Grid, containers, and responsive layout configuration
- [x] **Phase 4: Form Fields** - Form field widgets with validation and state management
- [x] **Phase 5: Navigation** - Top nav, side nav, breadcrumbs, routing configuration
- [x] **Phase 6: Page Renderer** - JSON-driven page/view rendering engine
- [x] **Phase 7: API Integration** - GraphQL data fetching, internal/external API patterns
- [x] **Phase 8: Theming** - Multiple themes, dark mode, custom widget support
- [x] **Phase 9: Hierarchical JSON Config** - Separate JSON files, navigation hierarchy (top -> side -> page)

## Phase Details

### Phase 1: Foundation
**Goal**: Project scaffold with Fluent 2 integration and widget architecture patterns
**Depends on**: Nothing (first phase)
**Research**: Unlikely (established patterns)
**Plans**: 2 plans

Plans:
- [x] 01-01: Project setup with Vite + React + Fluent UI v9
- [x] 01-02: Widget architecture (types, registry, renderer)

Key deliverables:
- React + TypeScript project setup (Vite or Next.js)
- @fluentui/react-components integration
- Widget base interface and registry pattern
- JSON schema foundation for widget configuration

### Phase 2: Core Widgets
**Goal**: Base widget library wrapping essential Fluent 2 components
**Depends on**: Phase 1
**Research**: Unlikely (Fluent 2 docs are comprehensive)
**Plans**: 2 plans

Plans:
- [x] 02-01: Display and action widgets (Text, Button)
- [x] 02-02: Input widgets (Input, Checkbox, Radio, Dropdown)

Key deliverables:
- Text/Label widgets
- Button widgets (primary, secondary, icon)
- Input widgets (text, number, date)
- Selection widgets (dropdown, checkbox, radio)
- Widget catalog/documentation

### Phase 3: Layout System
**Goal**: Grid and layout components for structured form placement
**Depends on**: Phase 2
**Research**: Unlikely (CSS Grid/Flexbox patterns)
**Plans**: 2 plans

Plans:
- [x] 03-01: Stack and Container widgets (flex layouts)
- [x] 03-02: Grid widget with responsive configuration

Key deliverables:
- Grid container with configurable columns/rows
- Stack/Flex layout components
- Responsive breakpoint configuration
- Spacing and alignment options

### Phase 4: Form Fields
**Goal**: Complete form field system with validation and state
**Depends on**: Phase 2, Phase 3
**Research**: Complete (React Hook Form + Zod selected)
**Plans**: 2 plans

Plans:
- [x] 04-01: Field widget wrapper (labels, hints, errors) + dependencies
- [x] 04-02: Form context provider and state management integration

Key deliverables:
- Form field wrapper with labels, hints, errors
- Validation rule configuration (JSON-defined)
- Form state management integration
- Field groups and conditional fields

### Phase 5: Navigation
**Goal**: Configurable navigation components
**Depends on**: Phase 2
**Research**: Unlikely (Fluent 2 nav components exist)
**Plans**: 2 plans

Plans:
- [x] 05-01: Navigation widgets (TopNav, Breadcrumb, Pivot)
- [x] 05-02: Navigation context + SideNav + route demo

Key deliverables:
- Top navigation bar configuration
- Side navigation/menu configuration
- Breadcrumb configuration
- Pivot/tab configuration for multi-section forms
- Routing integration (initial client-side)

### Phase 5: Navigation
**Goal**: Configurable navigation components
**Depends on**: Phase 2
**Research**: Unlikely (Fluent 2 nav components exist)
**Plans**: TBD

Key deliverables:
- Top navigation bar configuration
- Side navigation/menu configuration
- Breadcrumb configuration
- Pivot/tab configuration for multi-section forms
- Routing integration

### Phase 6: Page Renderer
**Goal**: JSON-driven page rendering engine
**Depends on**: Phase 3, Phase 4, Phase 5
**Research**: Unlikely (internal patterns)
**Plans**: 1 plan

Plans:
- [x] 06-01: Page schema, PageRenderer, and multi-page demo

Key deliverables:
- Page schema definition (PageConfig type)
- PageRenderer component (thin wrapper around WidgetRenderer)
- Multi-page demo with navigation-driven page switching
- Page-level error boundaries

### Phase 7: API Integration
**Goal**: Data fetching and mutation patterns
**Depends on**: Phase 6
**Research**: Likely (GraphQL client setup)
**Research topics**: Apollo vs urql vs TanStack Query, code generation for types
**Plans**: 1 plan

Plans:
- [x] 07-01: Action registry, event handlers, and async data loading

Key deliverables:
- Action registry for button/form handlers
- Event context for cross-widget communication
- Built-in actions (navigation, form submission, logging)
- Async data loading hook (useAsyncData)
- Demo with simulated API calls
- Architecture prepared for GraphQL client (future)

### Phase 8: Theming
**Goal**: Theme customization and dark mode support
**Depends on**: Phase 2
**Research**: Unlikely (Fluent 2 theming built-in)
**Plans**: 1 plan

Plans:
- [x] 08-01: ThemeProvider, useTheme hook, and theming demo

Key deliverables:
- Theme provider configuration
- Light/dark mode switching
- Custom theme creation
- Widget-level style overrides
- Custom widget registration pattern

### Phase 9: Hierarchical JSON Config
**Goal**: Separate JSON configuration into hierarchical files (top nav -> section -> page)
**Depends on**: Phase 6, Phase 8
**Research**: Unlikely (file structure patterns)
**Plans**: 1 plan

Plans:
- [x] 09-01: Sample app with hierarchical config (TopNavigation.json → sections → pages) and config loader

Key deliverables:
- TopNavigation.json defining top-level navigation
- Section folders with section.json files for side navigation
- Individual page.json files for each page
- Hierarchical navigation structure (top -> side -> page)
- Config loader that assembles hierarchy at runtime
- Updated sample app demonstrating new structure

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation | 2/2 | Complete | 2026-01-09 |
| 2. Core Widgets | 2/2 | Complete | 2026-01-09 |
| 3. Layout System | 2/2 | Complete | 2026-01-09 |
| 4. Form Fields | 2/2 | Complete | 2026-01-09 |
| 5. Navigation | 2/2 | Complete | 2026-01-10 |
| 6. Page Renderer | 1/1 | Complete | 2026-01-10 |
| 7. API Integration | 1/1 | Complete | 2026-01-10 |
| 8. Theming | 1/1 | Complete | 2026-01-10 |
| 9. Hierarchical JSON Config | 1/1 | Complete | 2026-01-11 |