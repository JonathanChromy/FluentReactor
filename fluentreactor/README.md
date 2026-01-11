# FluentReactor

A dynamic, JSON-configured React frontend framework for rapidly building consistent, high-quality UX using Microsoft Fluent 2 design components.

## What Is FluentReactor?

FluentReactor enables you to build complete React applications using **JSON configuration** instead of writing JSX components. Define your entire UI—pages, forms, navigation, layouts—in JSON files, and the framework renders them using Microsoft Fluent UI components.

### Key Benefits

- **No JSX Required**: Build UIs entirely through JSON configuration
- **AI-Friendly**: Structured JSON is easy for AI agents to generate and modify
- **Rapid Development**: Define complex forms and layouts in minutes
- **Type-Safe**: Full TypeScript support with strong typing
- **Enterprise Ready**: Built on Microsoft Fluent 2 design system
- **Extensible**: Easy to add custom widgets and actions

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:5173` to see the demo application.

### 3. Explore the Sample App

Check out the **Task Manager** sample application in `../sample-app/` to see a complete real-world example.

## Core Concepts

### Widgets

Widgets are the building blocks of FluentReactor. Each widget wraps a Fluent UI component with a JSON-friendly interface.

**Categories:**
- **Content**: Text, Button
- **Forms**: Input, Checkbox, RadioGroup, Dropdown, Form, Field
- **Layout**: Stack, Container, Grid, GridItem
- **Navigation**: TopNav, SideNav, Breadcrumb, Pivot
- **Providers**: NavigationProvider, ThemeProvider

### Pages

Pages are complete UI screens defined as widget trees in JSON:

```json
{
  "id": "my-page",
  "title": "My Page",
  "path": "/my-page",
  "layout": {
    "type": "stack",
    "props": { "direction": "vertical", "gap": "lg" },
    "children": [
      {
        "type": "text",
        "props": { "content": "Hello World", "size": 700 }
      }
    ]
  }
}
```

### Actions

Actions handle user interactions and business logic:

```typescript
import { actionRegistry } from 'fluentreactor/lib'

actionRegistry.register('my-action', async ({ data, navigate, formData }) => {
  // Your business logic here
  console.log('Action triggered with:', data)
})
```

Then reference in JSON:

```json
{
  "type": "button",
  "props": {
    "label": "Click Me",
    "action": "my-action",
    "actionData": { "foo": "bar" }
  }
}
```

### Built-in Actions

- `navigate` - Navigate to a different page
- `console.log` - Log to console
- `alert` - Show alert dialog
- `set-theme` - Set theme (light/dark)
- `toggle-theme` - Toggle between themes

## Framework API

### Widget Registry

Register custom widgets:

```typescript
import { widgetRegistry } from 'fluentreactor/lib'

widgetRegistry.register({
  type: 'my-widget',
  category: 'content',
  component: MyWidgetComponent,
  metadata: {
    displayName: 'My Widget',
    description: 'A custom widget',
  }
})
```

### Action Registry

Register custom actions:

```typescript
import { actionRegistry } from 'fluentreactor/lib'

actionRegistry.register('my-action', async (context) => {
  // context contains: data, navigate, formData
})
```

### Hooks

**useNavigation**: Access navigation context

```typescript
import { useNavigation } from 'fluentreactor/lib'

const { path, navigate } = useNavigation()
navigate('/new-path')
```

**useTheme**: Access theme context

```typescript
import { useTheme } from 'fluentreactor/lib'

const { currentTheme, setTheme, toggleTheme } = useTheme()
```

**useField**: Form field integration (React Hook Form)

```typescript
import { useField } from 'fluentreactor/lib'

const { field, fieldState } = useField({ name: 'email' })
```

**useAsyncData**: Async data loading pattern

```typescript
import { useAsyncData } from 'fluentreactor/lib'

const { data, loading, error, refetch } = useAsyncData(fetchFunction, dependencies)
```

## Project Structure

```
fluentreactor/
├── src/
│   ├── lib/              # Core framework utilities
│   │   ├── widget-registry.ts
│   │   ├── action-registry.ts
│   │   ├── navigation.tsx
│   │   ├── theme.tsx
│   │   ├── useField.ts
│   │   └── useAsyncData.ts
│   ├── types/            # TypeScript definitions
│   │   ├── widget.ts
│   │   ├── page.ts
│   │   └── action.ts
│   ├── widgets/          # Widget implementations
│   │   ├── TextWidget.tsx
│   │   ├── ButtonWidget.tsx
│   │   ├── FormWidget.tsx
│   │   └── ...
│   ├── pages/            # Page rendering
│   │   └── PageRenderer.tsx
│   └── App.tsx           # Demo application
└── README.md
```

## Widget Reference

### Content Widgets

**Text** - Display text content
```json
{ "type": "text", "props": { "content": "Hello", "size": 500, "weight": "bold" } }
```

**Button** - Interactive button
```json
{ "type": "button", "props": { "label": "Click", "appearance": "primary", "action": "my-action" } }
```

### Form Widgets

**Input** - Text input field
```json
{ "type": "input", "props": { "name": "email", "label": "Email", "type": "email", "required": true } }
```

**Checkbox** - Boolean checkbox
```json
{ "type": "checkbox", "props": { "name": "agree", "label": "I agree", "defaultChecked": true } }
```

**RadioGroup** - Multiple choice selection
```json
{
  "type": "radio-group",
  "props": {
    "name": "size",
    "label": "Size",
    "options": [
      { "value": "sm", "label": "Small" },
      { "value": "md", "label": "Medium" }
    ]
  }
}
```

**Dropdown** - Select dropdown
```json
{
  "type": "dropdown",
  "props": {
    "name": "country",
    "label": "Country",
    "options": [
      { "value": "us", "label": "United States" },
      { "value": "uk", "label": "United Kingdom" }
    ]
  }
}
```

**Form** - Form container with validation
```json
{
  "type": "form",
  "props": { "onSubmit": "submit-action", "defaultValues": {} },
  "children": [ /* form fields */ ]
}
```

### Layout Widgets

**Stack** - Flex layout (vertical/horizontal)
```json
{
  "type": "stack",
  "props": { "direction": "vertical", "gap": "md", "justify": "center" },
  "children": []
}
```

**Container** - Box with padding/background
```json
{
  "type": "container",
  "props": { "padding": "lg", "background": "subtle", "border": true },
  "children": []
}
```

**Grid** - CSS Grid layout
```json
{
  "type": "grid",
  "props": { "columns": 3, "gap": "md" },
  "children": []
}
```

### Navigation Widgets

**TopNav** - Horizontal navigation tabs
```json
{
  "type": "top-nav",
  "props": {
    "appearance": "subtle",
    "items": [
      { "id": "home", "label": "Home", "action": "navigate", "actionData": "/" }
    ]
  }
}
```

**Breadcrumb** - Breadcrumb navigation
```json
{
  "type": "breadcrumb",
  "props": {
    "items": [
      { "id": "home", "label": "Home", "href": "/" },
      { "id": "current", "label": "Current Page" }
    ]
  }
}
```

**Pivot** - Tabbed navigation
```json
{
  "type": "pivot",
  "props": {
    "items": [
      { "id": "tab1", "label": "Tab 1" },
      { "id": "tab2", "label": "Tab 2" }
    ]
  }
}
```

## Example Application

See the complete **Task Manager** sample in `../sample-app/` which demonstrates:

- Multi-page navigation
- Form handling with validation
- CRUD operations via actions
- Async data loading
- Theme switching
- Grid and Stack layouts

## Extending FluentReactor

### Creating Custom Widgets

1. Create widget component following the pattern:

```typescript
import { forwardRef } from 'react'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

interface MyWidgetProps {
  customProp: string
}

type MyWidgetConfig = BaseWidgetConfig<'my-widget', MyWidgetProps>

function MyWidgetComponent({ config }: WidgetProps<MyWidgetConfig>) {
  return <div>{config.props.customProp}</div>
}

widgetRegistry.register({
  type: 'my-widget',
  category: 'content',
  component: forwardRef(MyWidgetComponent),
  metadata: {
    displayName: 'My Widget',
    description: 'A custom widget',
  },
})
```

2. Import the widget file to register it
3. Use in JSON: `{ "type": "my-widget", "props": { "customProp": "value" } }`

### Creating Custom Actions

```typescript
import { actionRegistry } from 'fluentreactor/lib'

actionRegistry.register('fetch-data', async ({ data, navigate }) => {
  try {
    const response = await fetch(`/api/data/${data.id}`)
    const result = await response.json()
    console.log('Fetched:', result)
  } catch (error) {
    console.error('Fetch failed:', error)
  }
})
```

## Technology Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Fluent UI 2** - Component library (@fluentui/react-components)
- **React Hook Form** - Form state management
- **Zod** - Schema validation (ready for integration)
- **Vite** - Build tool

## Development

### Run Tests

```bash
npm test
```

### Build for Production

```bash
npm run build
```

### Type Check

```bash
tsc --noEmit
```

## Documentation

- **Widget Catalog**: See `src/widgets/` for all available widgets
- **Type Definitions**: See `src/types/` for TypeScript interfaces
- **Sample App**: See `../sample-app/` for complete example

## Contributing

This framework is designed for rapid prototyping and AI-assisted development. Contributions welcome!

## License

MIT
