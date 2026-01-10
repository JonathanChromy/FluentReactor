import { Text } from '@fluentui/react-components'
import type { BaseWidgetConfig } from './types'
import { WidgetRenderer, NavigationProviderWidget } from './widgets'
import { useNavigation } from './lib/navigation'

// Import widgets to trigger registration
import './widgets/TextWidget'
import './widgets/ButtonWidget'
import './widgets/InputWidget'
import './widgets/CheckboxWidget'
import './widgets/RadioGroupWidget'
import './widgets/DropdownWidget'
import './widgets/StackWidget'
import './widgets/ContainerWidget'
import './widgets/GridWidget'
import './widgets/GridItemWidget'
import './widgets/FormWidget'
import './widgets/FieldWidget'
import './widgets/TopNavWidget'
import './widgets/BreadcrumbWidget'
import './widgets/PivotWidget'
import './widgets/SideNavWidget'

/**
 * Demo configuration showing JSON-driven widget rendering with Grid layouts
 * and Field wrapper for form field structure
 */
const demoConfig: BaseWidgetConfig = {
  id: 'root',
  type: 'container',
  props: { maxWidth: 'lg', padding: 'lg', margin: 'auto' },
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
              props: { content: 'JSON-configured React forms with navigation and validation', size: 400 },
            },
          ],
        },

        // Navigation examples
        {
          id: 'navigation-section',
          type: 'stack',
          props: { direction: 'vertical', gap: 'sm' },
          children: [
            {
              id: 'navigation-title',
              type: 'text',
              props: { content: 'Navigation Widgets', size: 500, weight: 'semibold' },
            },
            {
              id: 'navigation-description',
              type: 'text',
              props: {
                content: 'Top nav, breadcrumb, pivot, and side nav wired to navigation context',
                size: 300,
              },
            },
            {
              id: 'navigation-card',
              type: 'container',
              props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
              children: [
                {
                  id: 'top-nav-demo',
                  type: 'top-nav',
                  props: {
                    defaultSelectedKey: '/overview',
                    appearance: 'neutral',
                    items: [
                      { id: '/overview', label: 'Overview' },
                      { id: '/forms', label: 'Forms' },
                      { id: '/layouts', label: 'Layouts' },
                    ],
                  },
                },
                {
                  id: 'breadcrumb-demo',
                  type: 'breadcrumb',
                  props: {
                    maxDisplayedItems: 4,
                    items: [
                      { id: 'root', label: 'Home', href: '#/' },
                      { id: 'product', label: 'Product', href: '#/product' },
                      { id: 'feature', label: 'Navigation', href: '#/product/navigation' },
                      { id: 'details', label: 'Demo' },
                    ],
                  },
                },
                {
                  id: 'pivot-demo',
                  type: 'pivot',
                  props: {
                    defaultSelectedKey: 'overview',
                    items: [
                      { id: 'overview', label: 'Overview' },
                      { id: 'details', label: 'Details' },
                      { id: 'activity', label: 'Activity' },
                    ],
                  },
                },
                {
                  id: 'side-nav-demo',
                  type: 'side-nav',
                  props: {
                    items: [
                      { id: 'overview', label: 'Overview', path: '/overview' },
                      {
                        id: 'forms',
                        label: 'Forms',
                        path: '/forms',
                        children: [
                          { id: 'builder', label: 'Form Builder', path: '/forms/builder' },
                          { id: 'submissions', label: 'Submissions', path: '/forms/submissions' },
                        ],
                      },
                      { id: 'layouts', label: 'Layouts', path: '/layouts' },
                    ],
                  },
                },
              ],
            },
          ],
        },

        // Form section with Grid layout
        {
          id: 'form-card',
          type: 'container',
          props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
          children: [
            {
              id: 'contact-form',
              type: 'form',
              props: {
                defaultValues: {
                  firstName: 'John',
                  lastName: 'Doe',
                  country: 'us',
                  contact: 'email',
                  newsletter: true,
                },
                onSubmit: 'contact-submit',
                debug: true,
              },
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
                    // 2-column Grid layout for form fields
                    {
                      id: 'form-grid',
                      type: 'grid',
                      props: { columns: 2, gap: 'md' },
                      children: [
                        {
                          id: 'first-name',
                          type: 'input',
                          props: { name: 'firstName', label: 'First Name', placeholder: 'John', required: true },
                        },
                        {
                          id: 'last-name',
                          type: 'input',
                          props: { name: 'lastName', label: 'Last Name', placeholder: 'Doe', required: true },
                        },
                        // Full-width email field with Field wrapper showing hint
                        {
                          id: 'email-grid-item',
                          type: 'grid-item',
                          props: { column: 'span 2' },
                          children: [
                            {
                              id: 'email-field',
                              type: 'field',
                              props: { label: 'Email Address', hint: "We'll never share your email", required: true },
                              children: [
                                {
                                  id: 'email-input',
                                  type: 'input',
                                  props: { name: 'email', type: 'email', placeholder: 'john.doe@example.com' },
                                },
                              ],
                            },
                          ],
                        },
                        // Country dropdown spans one column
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
                        // Website field with error state demonstration
                        {
                          id: 'website-field',
                          type: 'field',
                          props: { label: 'Website', error: 'Please enter a valid URL' },
                          children: [
                            {
                              id: 'website-input',
                              type: 'input',
                              props: { name: 'website', type: 'url', placeholder: 'https://example.com' },
                            },
                          ],
                        },
                        // Full-width message field
                        {
                          id: 'message-grid-item',
                          type: 'grid-item',
                          props: { column: 'span 2' },
                          children: [
                            {
                              id: 'message-input',
                              type: 'input',
                              props: { name: 'message', label: 'Message', placeholder: 'How can we help you?' },
                            },
                          ],
                        },
                        // Full-width contact preferences
                        {
                          id: 'prefs-grid-item',
                          type: 'grid-item',
                          props: { column: 'span 2' },
                          children: [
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
                          ],
                        },
                        // Full-width newsletter checkbox and buttons
                        {
                          id: 'footer-grid-item',
                          type: 'grid-item',
                          props: { column: 'span 2' },
                          children: [
                            {
                              id: 'footer-stack',
                              type: 'stack',
                              props: { direction: 'vertical', gap: 'md' },
                              children: [
                                {
                                  id: 'newsletter-checkbox',
                                  type: 'checkbox',
                                  props: { name: 'newsletter', label: 'Subscribe to newsletter', defaultChecked: true },
                                },
                                // Button row
                                {
                                  id: 'button-row',
                                  type: 'stack',
                                  props: { direction: 'horizontal', gap: 'sm', justify: 'end' },
                                  children: [
                                    {
                                      id: 'cancel-btn',
                                      type: 'button',
                                      props: { label: 'Cancel', appearance: 'secondary', type: 'button' },
                                    },
                                    {
                                      id: 'submit-btn',
                                      type: 'button',
                                      props: { label: 'Submit', appearance: 'primary', type: 'submit' },
                                    },
                                  ],
                                },
                              ],
                            },
                          ],
                        },
                      ],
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

const ROUTES: Record<string, { title: string; body: string }> = {
  '/overview': {
    title: 'Overview',
    body: 'High-level summary of FluentForms navigation and form capabilities.',
  },
  '/forms': {
    title: 'Forms',
    body: 'Configure form pages, validate with React Hook Form + Zod, and route submissions.',
  },
  '/forms/builder': {
    title: 'Form Builder',
    body: 'Compose fields, grid layouts, and actions using JSON configs for AI-friendly authoring.',
  },
  '/forms/submissions': {
    title: 'Submissions',
    body: 'Review captured data, apply filters, and trigger follow-up workflows.',
  },
  '/layouts': {
    title: 'Layouts',
    body: 'Use Stack, Grid, and Container widgets with spacing tokens for responsive structure.',
  },
}

function RouteContent() {
  const { path } = useNavigation()
  const current = ROUTES[path] ?? ROUTES['/overview']

  return (
    <div style={{ padding: '16px', border: '1px solid #e0e0e0', borderRadius: '8px', background: '#f5f5f5' }}>
      <Text weight="semibold" size={400} block>
        {current.title}
      </Text>
      <Text size={300} block>
        {current.body}
      </Text>
    </div>
  )
}

function App() {
  return (
    <NavigationProviderWidget
      config={{ id: 'nav-provider', type: 'navigation-provider', props: { defaultPath: '/overview' } }}
    >
      <WidgetRenderer config={demoConfig} />
      <div style={{ marginTop: '16px' }}>
        <RouteContent />
      </div>
    </NavigationProviderWidget>
  )
}

export default App