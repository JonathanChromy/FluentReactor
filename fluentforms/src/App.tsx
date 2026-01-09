import type { BaseWidgetConfig } from './types'
import { WidgetRenderer } from './widgets'

// Import widgets to trigger registration
import './widgets/TextWidget'
import './widgets/ButtonWidget'
import './widgets/InputWidget'
import './widgets/CheckboxWidget'
import './widgets/RadioGroupWidget'
import './widgets/DropdownWidget'
import './widgets/StackWidget'
import './widgets/ContainerWidget'

/**
 * Demo configuration showing JSON-driven widget rendering with layouts
 */
const demoConfig: BaseWidgetConfig = {
  id: 'root',
  type: 'container',
  props: { maxWidth: 'md', padding: 'lg', margin: 'auto' },
  children: [
    {
      id: 'main-stack',
      type: 'stack',
      props: { direction: 'vertical', gap: 'lg' },
      children: [
        // Header section
        {
          id: 'header',
          type: 'stack',
          props: { direction: 'vertical', gap: 'xs' },
          children: [
            {
              id: 'heading',
              type: 'text',
              props: { content: 'FluentForms Demo', size: 700, weight: 'bold' },
            },
            {
              id: 'description',
              type: 'text',
              props: { content: 'JSON-configured React forms with layout widgets', size: 400 },
            },
          ],
        },

        // Form section with card styling
        {
          id: 'form-card',
          type: 'container',
          props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
          children: [
            {
              id: 'form-stack',
              type: 'stack',
              props: { direction: 'vertical', gap: 'md' },
              children: [
                {
                  id: 'form-title',
                  type: 'text',
                  props: { content: 'Contact Form', size: 500, weight: 'semibold' },
                },
                {
                  id: 'name-input',
                  type: 'input',
                  props: { name: 'name', label: 'Full Name', placeholder: 'Enter your name', required: true },
                },
                {
                  id: 'email-input',
                  type: 'input',
                  props: { name: 'email', label: 'Email Address', type: 'email', placeholder: 'user@example.com' },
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
                {
                  id: 'contact-preference',
                  type: 'radio-group',
                  props: {
                    name: 'contact',
                    label: 'Preferred contact method',
                    options: [
                      { value: 'email', label: 'Email' },
                      { value: 'phone', label: 'Phone' },
                    ],
                    defaultValue: 'email',
                    layout: 'horizontal',
                  },
                },
                {
                  id: 'newsletter-checkbox',
                  type: 'checkbox',
                  props: { name: 'newsletter', label: 'Subscribe to newsletter', defaultChecked: true },
                },
                // Button row using horizontal stack
                {
                  id: 'button-row',
                  type: 'stack',
                  props: { direction: 'horizontal', gap: 'sm', justify: 'end' },
                  children: [
                    {
                      id: 'cancel-btn',
                      type: 'button',
                      props: { label: 'Cancel', appearance: 'secondary' },
                    },
                    {
                      id: 'submit-btn',
                      type: 'button',
                      props: { label: 'Submit', appearance: 'primary' },
                    },
                  ],
                },
              ],
            },
          ],
        },

        // Footer showing unknown widget fallback
        {
          id: 'unknown-widget',
          type: 'future-widget',
          props: { some: 'config' },
        },
      ],
    },
  ],
}

function App() {
  return <WidgetRenderer config={demoConfig} />
}

export default App