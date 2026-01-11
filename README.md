# FluentForms Workspace

This repository contains the **FluentForms** framework and a sample application demonstrating its usage.

## What's Inside

```
.
├── fluentforms/        # The FluentForms framework (core library)
│   ├── src/
│   │   ├── lib/        # Core utilities (registries, hooks)
│   │   ├── types/      # TypeScript definitions
│   │   ├── widgets/    # Widget implementations
│   │   └── pages/      # Page rendering system
│   └── README.md       # Framework documentation
│
└── sample-app/         # Sample application with hierarchical config
    ├── src/
    │   ├── config/     # Hierarchical JSON configuration
    │   │   ├── TopNavigation.json
    │   │   ├── dashboard/
    │   │   │   ├── section.json
    │   │   │   ├── overview/page.json
    │   │   │   └── stats/page.json
    │   │   ├── tasks/
    │   │   └── settings/
    │   ├── utils/      # Config loader
    │   └── App.tsx     # Application root
    └── README.md       # Sample app documentation
```

## Quick Start

### Run the Framework Demo

```bash
cd fluentforms
npm install
npm run dev
```

Visit `http://localhost:5173` to see the FluentForms demo with various widget examples.

### Run the Sample Application

```bash
cd sample-app
npm install
npm run dev
```

Visit `http://localhost:3001` to see a complete Task Manager application built entirely with JSON configuration.

## What Is FluentForms?

FluentForms is a **JSON-configured React framework** that enables rapid UI development without writing JSX. The core concept:

**Define UIs in JSON → Framework renders them using Fluent UI components**

### Core to the Framework

The following components are **essential** to FluentForms:

#### 1. Registry Systems
- **Widget Registry** (`lib/widget-registry.ts`) - Central registration for all UI widgets
- **Action Registry** (`lib/action-registry.ts`) - Register and execute user interactions

#### 2. Rendering System
- **Widget Renderer** (`widgets/WidgetRenderer.tsx`) - Renders widget trees from JSON
- **Page Renderer** (`pages/PageRenderer.tsx`) - Renders complete pages with error boundaries

#### 3. Type System
- **Widget Types** (`types/widget.ts`) - Base interfaces for all widgets
- **Page Types** (`types/page.ts`) - Page configuration interface
- **Action Types** (`types/action.ts`) - Action handler contracts

#### 4. Core Hooks
- `useField` - Form field integration with React Hook Form
- `useAsyncData` - Async data loading with loading/error states
- `useNavigation` - Navigation context for routing
- `useTheme` - Theme switching (light/dark mode)

#### 5. Essential Widgets
- **Layout**: Stack, Container, Grid, GridItem
- **Content**: Text, Button
- **Forms**: Form, Field, Input, Checkbox, RadioGroup, Dropdown
- **Navigation**: TopNav, SideNav, Breadcrumb, Pivot
- **Providers**: NavigationProvider, ThemeProvider

### Using the Framework

Applications consume FluentForms by:

1. **Importing the framework**:
   ```typescript
   import { PageRenderer, actionRegistry, useNavigation } from 'fluentforms/lib'
   ```

2. **Defining pages in JSON**:
   ```json
   {
     "id": "my-page",
     "title": "My Page",
     "layout": {
       "type": "stack",
       "children": [...]
     }
   }
   ```

3. **Registering custom actions**:
   ```typescript
   actionRegistry.register('my-action', async ({ data }) => {
     // Business logic here
   })
   ```

4. **Rendering pages**:
   ```typescript
   <PageRenderer page={pageConfig} />
   ```

## Sample App: Hierarchical Config Demo

The `sample-app/` directory contains a **complete production-style application** showcasing:

### Features Demonstrated
- ✅ **Hierarchical JSON config** - TopNavigation → Section → Page structure
- ✅ Multi-section navigation (Dashboard, Tasks, Settings)
- ✅ Config loader that assembles distributed JSON files
- ✅ Navigation-driven routing (top nav + side nav)
- ✅ Theme switching (light/dark)
- ✅ Complex layouts (Grid, Stack, Container)
- ✅ Modular, maintainable config structure
- ✅ File structure mirrors navigation hierarchy

### Key Files in Sample App

- **`config/TopNavigation.json`** - Top-level navigation structure
- **`config/{section}/section.json`** - Side navigation per section (3 sections)
- **`config/{section}/{page}/page.json`** - Individual page layouts (5 pages)
- **`utils/config-loader.ts`** - Assembles hierarchy into runtime structure
- **`App.tsx`** - Root component with navigation and routing

### No React Components Needed

The sample app demonstrates that you can build a complete, functional application **entirely through JSON configuration**. The hierarchical config pattern provides:

1. **Clear structure** - Navigation hierarchy mirrors file structure
2. **Modularity** - Each page in its own file
3. **Maintainability** - Easy to find and update specific pages
4. **Scalability** - Add sections/pages without touching existing files
5. **AI-friendly** - Predictable patterns for code generation

The only React code needed:
- Framework imports
- Config loader
- Navigation and routing logic

All UI (layouts, buttons, navigation) is defined in distributed JSON files.

## Design Philosophy

### JSON-First Configuration
- **Human-readable**: JSON is easy to understand and modify
- **AI-friendly**: Structured format is easy for AI agents to generate
- **Type-safe**: TypeScript definitions ensure correctness
- **Portable**: JSON can be stored, versioned, and generated dynamically

### Widget-Based Architecture
- **Atomic widgets**: Each widget wraps one Fluent UI component
- **Composable**: Widgets nest to create complex UIs
- **Extensible**: Add custom widgets easily
- **Error-resilient**: Error boundaries prevent cascade failures

### Action-Driven Interactions
- **Declarative**: Define what happens, not how
- **Centralized**: All business logic in action handlers
- **Testable**: Actions are pure functions
- **Reusable**: Same action from multiple triggers

### AI Acceleration
This framework is optimized for AI-assisted development:
- **Predictable patterns**: Consistent structure reduces hallucinations
- **Clear schema**: Well-defined types guide AI generation
- **Widget catalog**: Limited, well-documented options improve accuracy
- **JSON format**: Universal, parseable by all AI models

## Documentation

- **Framework Docs**: See [fluentforms/README.md](fluentforms/README.md)
- **Sample App Docs**: See [sample-app/README.md](sample-app/README.md)
- **Widget Reference**: See [fluentforms/src/widgets/](fluentforms/src/widgets/)
- **Type Definitions**: See [fluentforms/src/types/](fluentforms/src/types/)

## Getting Started

1. **Explore the framework demo**:
   ```bash
   cd fluentforms && npm install && npm run dev
   ```

2. **Study the sample app**:
   ```bash
   cd sample-app && npm install && npm run dev
   ```

3. **Read the page configurations**:
   - Framework demo: `fluentforms/src/App.tsx` (inline JSON, single-file approach)
   - Sample app: `sample-app/src/config/` (hierarchical JSON, multi-file approach)

4. **Examine the action handlers**:
   - Sample app: `sample-app/src/actions/task-actions.ts`

5. **Build your own app**:
   - Create new folder
   - Import FluentForms
   - Define pages in JSON
   - Register custom actions
   - Done!

## Technology Stack

- **React 19** - UI library
- **TypeScript** - Type safety and developer experience
- **Fluent UI 2** - Microsoft design system
- **React Hook Form** - Form state management
- **Vite** - Fast build tool and dev server

## Use Cases

### Perfect For:
- ✅ Admin panels and dashboards
- ✅ Internal tools and forms
- ✅ CRUD applications
- ✅ Configuration UIs
- ✅ AI-generated interfaces
- ✅ Rapid prototyping
- ✅ Enterprise applications with consistent design

### Not Ideal For:
- ❌ Highly custom, pixel-perfect designs
- ❌ Marketing websites
- ❌ Applications requiring complex animations
- ❌ Native mobile apps (web only)

## Contributing

This is an open framework designed for rapid development and AI collaboration. Contributions welcome!

### Adding Widgets

1. Create widget component in `fluentforms/src/widgets/`
2. Register in widget registry
3. Export from barrel file
4. Document in README

### Adding Features

1. Add to core lib (`fluentforms/src/lib/`)
2. Add TypeScript definitions
3. Update documentation
4. Add example to demo or sample app

## License

MIT

---

**Built for rapid UI development, optimized for human and AI collaboration.**
