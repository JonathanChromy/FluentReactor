# Building Your First FluentReactor App

This guide walks you through creating a new application using the FluentReactor framework.

## Prerequisites

- Node.js 18+ installed
- Basic understanding of React and TypeScript
- Familiarity with JSON

## Step 1: Set Up Your Project

Create a new Vite + React + TypeScript project:

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install
```

Install FluentReactor dependencies:

```bash
npm install @fluentui/react-components @fluentui/react-icons react-hook-form zod
```

## Step 2: Copy Framework Files

Copy the FluentReactor framework into your project:

```bash
# From the root of this workspace
cp -r fluentreactor/src/lib my-app/src/
cp -r fluentreactor/src/types my-app/src/
cp -r fluentreactor/src/widgets my-app/src/
cp -r fluentreactor/src/pages my-app/src/
```

Or, if you want to use it as a linked dependency, see "Option B" below.

## Step 3: Create Your Configuration Structure

**Option A: Hierarchical Config (Recommended)**

Create a hierarchical structure that mirrors navigation:

```bash
mkdir -p src/config/dashboard/overview
```

Create `src/config/TopNavigation.json`:

```json
{
  "id": "top-nav",
  "items": [
    { "id": "home", "label": "Home", "section": "home" },
    { "id": "dashboard", "label": "Dashboard", "section": "dashboard" }
  ],
  "defaultSection": "home"
}
```

Create `src/config/home/section.json`:

```json
{
  "id": "home",
  "label": "Home",
  "items": [
    { "id": "overview", "label": "Overview", "page": "overview" }
  ],
  "defaultPage": "overview"
}
```

Create `src/config/home/overview/page.json`:

```json
{
  "id": "overview",
  "title": "Home",
  "path": "/home/overview",
  "layout": {
    "id": "root",
    "type": "container",
    "padding": "lg",
    "children": [
      {
        "id": "greeting",
        "type": "text",
        "variant": "title1",
        "text": "Welcome to My App!"
      },
      {
        "id": "description",
        "type": "text",
        "variant": "body",
        "text": "Built with FluentReactor framework"
      },
      {
        "id": "action-btn",
        "type": "button",
        "label": "Get Started",
        "appearance": "primary",
        "onAction": "console.log"
      }
    ]
  }
}
```

Create `src/utils/config-loader.ts` - see [sample-app/src/utils/config-loader.ts](sample-app/src/utils/config-loader.ts) for the implementation.

**Option B: Single File Config (Simple)**

Create `src/config/pages.json` with all pages in one file (see legacy approach in sample-app docs).

## Step 4: Create Your App Component

**Option A: Hierarchical Config App (Recommended)**

Create `src/App.tsx`:

```typescript
import { PageRenderer } from './pages'
import { WidgetRenderer } from './widgets'
import { useNavigation, NavigationProvider, ThemeProvider } from './lib'
import { assembleAppConfig } from './utils/config-loader'
import type { PageConfig } from './types'

// Import widgets to register them
import './widgets/TextWidget'
import './widgets/ButtonWidget'
import './widgets/ContainerWidget'
import './widgets/TopNavWidget'
import './widgets/SideNavWidget'
// ... import other widgets as needed

// Load config at module level
const appConfig = assembleAppConfig()

function AppShell() {
  const { path } = useNavigation()
  const currentPage = appConfig.pages.get(path) ?? appConfig.pages.get(`/${appConfig.topNav.defaultSection}/overview`)

  
  // Build navigation widget configs (see sample-app for full implementation)
  const topNavConfig = { /* ... */ }
  const sideNavConfig = { /* ... */ }
  
  return (
    <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', height: '100vh' }}>
      <WidgetRenderer config={topNavConfig} />
      {currentPage && <PageRenderer page={currentPage} />}
    </div>
  )
}

function App() {
  const defaultSection = appConfig.topNav.defaultSection
  const section = appConfig.sections.get(defaultSection)
  const defaultPath = section ? `/${defaultSection}/${section.defaultPage}` : '/home/overview'
  
  return (
    <NavigationProvider defaultPath={defaultPath}>
      <ThemeProvider theme="light">
        <AppShell />
      </ThemeProvider>
    </NavigationProvider>
  )
}

export default App
```

**Option B: Single File Config App**

See the simplified single-file approach in the previous QUICKSTART version (fluentreactor demo uses this).

**📚 Full Example:** See [sample-app/src/App.tsx](sample-app/src/App.tsx) for a complete hierarchical config implementation with top nav, side nav, and routing.

## Step 5: Register Custom Actions (Optional)

Create `src/actions/custom-actions.ts`:

```typescript
import { actionRegistry } from '../lib'

// Register a custom action
actionRegistry.register('greet-user', async ({ data }) => {
  alert(`Hello, ${data.name}!`)
})

// Register another action
actionRegistry.register('save-data', async ({ formData }) => {
  console.log('Saving data:', formData)
  // Call your API here
  await fetch('/api/save', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
})
```

Then import in `src/main.tsx`:

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './actions/custom-actions' // Register actions

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

## Step 6: Run Your App

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app!

## Next Steps

### Add More Pages

Add more entries to `pages.json`:

```json
{
  "/": { ... },
  "/about": {
    "id": "about",
    "title": "About",
    "path": "/about",
    "layout": { ... }
  }
}
```

### Add Navigation

Update your pages to include TopNav:

```json
{
  "id": "nav-bar",
  "type": "top-nav",
  "props": {
    "items": [
      { "id": "home", "label": "Home", "action": "navigate", "actionData": "/" },
      { "id": "about", "label": "About", "action": "navigate", "actionData": "/about" }
    ]
  }
}
```

### Create Forms

Use form widgets:

```json
{
  "id": "contact-form",
  "type": "form",
  "props": { "onSubmit": "save-data" },
  "children": [
    {
      "type": "input",
      "props": { "name": "name", "label": "Name", "required": true }
    },
    {
      "type": "input",
      "props": { "name": "email", "label": "Email", "type": "email", "required": true }
    },
    {
      "type": "button",
      "props": { "label": "Submit", "type": "submit", "appearance": "primary" }
    }
  ]
}
```

### Add Async Data

Use `useAsyncData` hook:

```typescript
import { useAsyncData } from './lib'

function DataComponent() {
  const { data, loading, error } = useAsyncData(
    async () => {
      const res = await fetch('/api/data')
      return res.json()
    },
    []
  )

  if (loading) return <div>Loading...</div>
  if (error) return <div>Error: {error.message}</div>
  return <div>{JSON.stringify(data)}</div>
}
```

### Create Custom Widgets

See the framework docs for creating custom widgets.

## Option B: Use Framework as Linked Package

Instead of copying files, you can link the framework:

1. Build the framework:
   ```bash
   cd fluentreactor
   npm run build
   npm link
   ```

2. Link in your app:
   ```bash
   cd my-app
   npm link fluentreactor
   ```

3. Import from package:
   ```typescript
   import { PageRenderer, useNavigation } from 'fluentreactor'
   ```

## Tips for Success

1. **Start simple**: Begin with basic layouts before adding complex forms
2. **Use hierarchical config**: Organize pages in folders matching navigation structure
3. **Use the demo**: Refer to `fluentreactor/src/App.tsx` for single-file examples
4. **Study the sample**: The sample-app shows hierarchical config best practices
5. **Read widget docs**: Each widget has props documented in its source file
6. **Test incrementally**: Add one section/page at a time
7. **Use TypeScript**: The type system will catch configuration errors

## Common Patterns

### Page Layout Template

```json
{
  "type": "container",
  "props": { "maxWidth": "lg", "padding": "lg" },
  "children": [
    {
      "type": "stack",
      "props": { "direction": "vertical", "gap": "lg" },
      "children": [
        { "type": "text", "props": { "content": "Page Title", "size": 900 } },
        { /* main content */ }
      ]
    }
  ]
}
```

### Form Layout Template

```json
{
  "type": "form",
  "props": { "onSubmit": "submit-action" },
  "children": [
    {
      "type": "grid",
      "props": { "columns": 2, "gap": "md" },
      "children": [
        { "type": "input", "props": { ... } },
        { "type": "input", "props": { ... } }
      ]
    },
    {
      "type": "stack",
      "props": { "direction": "horizontal", "gap": "sm", "justify": "end" },
      "children": [
        { "type": "button", "props": { "label": "Cancel", "appearance": "secondary" } },
        { "type": "button", "props": { "label": "Submit", "type": "submit", "appearance": "primary" } }
      ]
    }
  ]
}
```

### Dashboard Layout Template

```json
{
  "type": "grid",
  "props": { "columns": 3, "gap": "lg" },
  "children": [
    {
      "type": "container",
      "props": { "padding": "lg", "background": "subtle", "border": true },
      "children": [
        { "type": "text", "props": { "content": "Card 1" } }
      ]
    }
    // ... more cards
  ]
}
```

## Troubleshooting

**Widgets not rendering?**
- Make sure you imported the widget file to register it
- Check the `type` matches the registered type exactly

**Actions not firing?**
- Verify action is registered in `actionRegistry`
- Check action name matches exactly (case-sensitive)
- Look for console errors

**Navigation not working?**
- Ensure `NavigationProvider` wraps your app
- Use `navigate` action or `useNavigation` hook
- Check path matches page definition

**Theme not changing?**
- Ensure `ThemeProvider` wraps your app
- Use `set-theme` or `toggle-theme` actions
- Check theme prop is 'light' or 'dark'

## Resources

- **Framework README**: [fluentreactor/README.md](fluentreactor/README.md)
- **Sample App**: [sample-app/](sample-app/) - Hierarchical config example
- **Config Loader**: [sample-app/src/utils/config-loader.ts](sample-app/src/utils/config-loader.ts)
- **Widget Source**: [fluentreactor/src/widgets/](fluentreactor/src/widgets/)
- **Type Definitions**: [fluentreactor/src/types/](fluentreactor/src/types/)
- **Fluent UI Docs**: https://fluent2.microsoft.design/

## Getting Help

- Review the sample Task Manager app for patterns
- Check widget source files for prop definitions
- Look at type definitions in `src/types/`
- Test with the framework demo first

---

**Now go build something amazing! 🚀**
