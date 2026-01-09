import type { BaseWidgetConfig } from './types'
import { WidgetRenderer } from './widgets'

// Import widgets to trigger registration
import './widgets/TextWidget'
import './widgets/ButtonWidget'
import './widgets/InputWidget'
import './widgets/CheckboxWidget'
import './widgets/RadioGroupWidget'
import './widgets/DropdownWidget'

/**
 * Demo configuration showing JSON-driven widget rendering
 */
const demoConfig: BaseWidgetConfig[] = [
  // Header section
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

  // Display widgets section
  {
    id: 'display-header',
    type: 'text',
    props: { content: 'Display Widgets', size: 500, weight: 'semibold' },
  },
  {
    id: 'sample-text',
    type: 'text',
    props: { content: 'This is a text widget with italic styling', italic: true },
  },

  // Action widgets section
  {
    id: 'action-header',
    type: 'text',
    props: { content: 'Action Widgets', size: 500, weight: 'semibold' },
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

  // Input widgets section
  {
    id: 'input-header',
    type: 'text',
    props: { content: 'Input Widgets', size: 500, weight: 'semibold' },
  },
  {
    id: 'text-input',
    type: 'input',
    props: { 
      name: 'username', 
      label: 'Username', 
      placeholder: 'Enter your username',
      required: true,
    },
  },
  {
    id: 'email-input',
    type: 'input',
    props: { 
      name: 'email', 
      label: 'Email Address', 
      type: 'email',
      placeholder: 'user@example.com',
    },
  },
  {
    id: 'password-input',
    type: 'input',
    props: { 
      name: 'password', 
      label: 'Password', 
      type: 'password',
      placeholder: 'Enter password',
    },
  },
  {
    id: 'newsletter-checkbox',
    type: 'checkbox',
    props: { 
      name: 'newsletter', 
      label: 'Subscribe to newsletter',
      defaultChecked: true,
    },
  },
  {
    id: 'contact-preference',
    type: 'radio-group',
    props: { 
      name: 'contact', 
      label: 'Preferred contact method',
      options: [
        { value: 'email', label: 'Email' },
        { value: 'phone', label: 'Phone' },
        { value: 'sms', label: 'SMS' },
      ],
      defaultValue: 'email',
    },
  },
  {
    id: 'country-dropdown',
    type: 'dropdown',
    props: { 
      name: 'country', 
      label: 'Country',
      placeholder: 'Select a country',
      options: [
        { value: 'us', label: 'United States' },
        { value: 'uk', label: 'United Kingdom' },
        { value: 'ca', label: 'Canada' },
        { value: 'au', label: 'Australia' },
      ],
    },
  },

  // Unknown widget for fallback demo
  {
    id: 'unknown-widget',
    type: 'future-widget',
    props: { some: 'config' },
  },
]

function App() {
  return (
    <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '600px' }}>
      {demoConfig.map((config) => (
        <WidgetRenderer key={config.id} config={config} />
      ))}
    </div>
  )
}

export default App