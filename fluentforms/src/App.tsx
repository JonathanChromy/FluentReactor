import type { BaseWidgetConfig } from './types'
import { WidgetRenderer } from './widgets'

// Import widgets to trigger registration
import './widgets/TextWidget'
import './widgets/ButtonWidget'

/**
 * Demo configuration showing JSON-driven widget rendering
 */
const demoConfig: BaseWidgetConfig[] = [
  {
    id: 'heading',
    type: 'text',
    props: { content: 'FluentForms Demo', size: 700, weight: 'bold' },
  },
  {
    id: 'description',
    type: 'text',
    props: { content: 'JSON-configured React forms powered by Fluent UI', size: 400 },
  },
  {
    id: 'spacer-1',
    type: 'text',
    props: { content: '' },
  },
  {
    id: 'primary-btn',
    type: 'button',
    props: { label: 'Primary Action', appearance: 'primary' },
  },
  {
    id: 'secondary-btn',
    type: 'button',
    props: { label: 'Secondary', appearance: 'secondary' },
  },
  {
    id: 'outline-btn',
    type: 'button',
    props: { label: 'Outline', appearance: 'outline' },
  },
  {
    id: 'spacer-2',
    type: 'text',
    props: { content: '' },
  },
  {
    id: 'unknown-widget',
    type: 'future-widget',
    props: { some: 'config' },
  },
]

function App() {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
      {demoConfig.map((config) => (
        <WidgetRenderer key={config.id} config={config} />
      ))}
    </div>
  )
}

export default App