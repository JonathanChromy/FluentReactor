import type { BaseWidgetConfig, PageConfig } from './types'
import { NavigationProviderWidget, ThemeProviderWidget } from './widgets'
import { PageRenderer } from './pages'
import { useNavigation, actionRegistry, useAsyncData, useTheme } from './lib'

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

// Register custom action for data fetching demo
actionRegistry.register('fetch-user', async ({ data }) => {
  console.log('Fetch user action triggered with data:', data)
  // Simulated API call - in production this would call a real API
  await new Promise((resolve) => setTimeout(resolve, 1000))
  console.log('User data "fetched" (simulated)')
})

/**
 * Component demonstrating useAsyncData hook
 */
function DataDemoComponent() {
  const fetchUser = async () => {
    // Simulate API call with 1 second delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return {
      id: Math.floor(Math.random() * 1000),
      name: 'John Doe',
      email: 'john.doe@example.com',
      role: 'Developer',
    }
  }

  const { data, loading, error, refetch } = useAsyncData(fetchUser, [])

  if (loading) {
    return (
      <div style={{ padding: '16px', textAlign: 'center' }}>
        <div>Loading user data...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div style={{ padding: '16px', color: '#d13438' }}>
        <div>Error: {error.message}</div>
        <button onClick={refetch} style={{ marginTop: '8px' }}>
          Retry
        </button>
      </div>
    )
  }

  return (
    <div style={{ padding: '16px' }}>
      <div style={{ marginBottom: '12px' }}>
        <strong>User Data:</strong>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
        <div><strong>ID:</strong> {data?.id}</div>
        <div><strong>Name:</strong> {data?.name}</div>
        <div><strong>Email:</strong> {data?.email}</div>
        <div><strong>Role:</strong> {data?.role}</div>
      </div>
      <button
        onClick={refetch}
        style={{
          padding: '8px 16px',
          background: '#0078d4',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Refetch Data
      </button>
    </div>
  )
}

/**
 * Component demonstrating current theme state
 */
function ThemingDemoComponent() {
  const { currentTheme } = useTheme()
  return (
    <div style={{ padding: '16px' }}>
      <div style={{ marginBottom: '8px' }}><strong>Current Theme:</strong> {currentTheme}</div>
      <div style={{ fontSize: '12px', color: '#616161' }}>
        Use the buttons below to switch between light and dark themes.
      </div>
    </div>
  )
}

/**
 * Page definitions - each page is a complete widget tree
 */
const PAGES: Record<string, PageConfig> = {
  '/overview': {
    id: 'overview-page',
    title: 'Overview',
    path: '/overview',
    description: 'Overview of FluentForms capabilities',
    layout: {
      id: 'overview-root',
      type: 'container',
      props: { maxWidth: 'lg', padding: 'lg', margin: 'auto' },
      children: [
        {
          id: 'overview-stack',
          type: 'stack',
          props: { direction: 'vertical', gap: 'lg' },
          children: [
            {
              id: 'overview-header',
              type: 'stack',
              props: { direction: 'vertical', gap: 'xs' },
              children: [
                {
                  id: 'overview-heading',
                  type: 'text',
                  props: { content: 'FluentForms Overview', size: 700, weight: 'bold' },
                },
                {
                  id: 'overview-description',
                  type: 'text',
                  props: {
                    content: 'JSON-configured React forms with navigation and validation',
                    size: 400,
                  },
                },
              ],

              '/data-demo': {
                id: 'data-demo-page',
                title: 'Data Demo',
                path: '/data-demo',
                description: 'Async data loading demonstration',
                layout: {
                  id: 'data-demo-root',
                  type: 'container',
                  props: { maxWidth: 'lg', padding: 'lg', margin: 'auto' },
                  children: [
                    {
                      id: 'data-demo-stack',
                      type: 'stack',
                      props: { direction: 'vertical', gap: 'lg' },
                      children: [
                        {
                          id: 'data-demo-header',
                          type: 'text',
                          props: { content: 'Async Data Loading', size: 700, weight: 'bold' },
                        },
                        {
                          id: 'data-demo-description',
                          type: 'text',
                          props: {
                            content: 'Demonstrates useAsyncData hook with loading, error, and success states',
                            size: 400,
                          },
                        },
                        {
                          id: 'data-demo-card',
                          type: 'container',
                          props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
                          children: [
                            {
                              id: 'data-demo-content',
                              type: 'stack',
                              props: { direction: 'vertical', gap: 'md' },
                              children: [
                                {
                                  id: 'data-demo-title',
                                  type: 'text',
                                  props: { content: 'User Data with Refetch', size: 500, weight: 'semibold' },
                                },
                                {
                                  id: 'data-demo-info',
                                  type: 'text',
                                  props: {
                                    content: 'This demonstrates async data loading with a simulated 1-second API call.',
                                    size: 300,
                                  },
                                },
                              ],
                            },
                          ],
                        },
                        {
                          id: 'button-demo-card',
                          type: 'container',
                          props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
                          children: [
                            {
                              id: 'button-demo-content',
                              type: 'stack',
                              props: { direction: 'vertical', gap: 'md' },
                              children: [
                                {
                                  id: 'button-demo-title',
                                  type: 'text',
                                  props: { content: 'Action Buttons', size: 500, weight: 'semibold' },
                                },
                                {
                                  id: 'button-stack',
                                  type: 'stack',
                                  props: { direction: 'horizontal', gap: 'sm' },
                                  children: [
                                    {
                                      id: 'fetch-button',
                                      type: 'button',
                                      props: {
                                        label: 'Trigger Fetch Action',
                                        appearance: 'primary',
                                        action: 'fetch-user',
                                        actionData: { userId: 123 },
                                      },
                                    },
                                    {
                                      id: 'log-button',
                                      type: 'button',
                                      props: {
                                        label: 'Console Log',
                                        appearance: 'secondary',
                                        action: 'console.log',
                                        actionData: 'Hello from action!',
                                      },
                                    },
                                    {
                                      id: 'alert-button',
                                      type: 'button',
                                      props: {
                                        label: 'Alert',
                                        appearance: 'outline',
                                        action: 'alert',
                                        actionData: 'Action executed successfully!',
                                      },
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
              },
            },
            {
              id: 'overview-card',
              type: 'container',
              props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
              children: [
                {
                  id: 'overview-content',
                  type: 'stack',
                  props: { direction: 'vertical', gap: 'md' },
                  children: [
                    {
                      id: 'overview-intro',
                      type: 'text',
                      props: {
                        content: 'Enable rapid creation of enterprise-quality forms through JSON configuration.',
                        size: 400,
                      },
                    },
                    {
                      id: 'features-title',
                      type: 'text',
                      props: { content: 'Key Features:', size: 500, weight: 'semibold' },
                    },
                    {
                      id: 'features-list',
                      type: 'stack',
                      props: { direction: 'vertical', gap: 'sm' },
                      children: [
                        {
                          id: 'feature-1',
                          type: 'text',
                          props: { content: '• Navigation widgets (TopNav, Breadcrumb, Pivot, SideNav)', size: 300 },
                        },
                        {
                          id: 'feature-2',
                          type: 'text',
                          props: { content: '• Form fields with validation (React Hook Form + Zod)', size: 300 },
                        },
                        {
                          id: 'feature-3',
                          type: 'text',
                          props: { content: '• Layout widgets (Stack, Grid, Container)', size: 300 },
                        },
                        {
                          id: 'feature-4',
                          type: 'text',
                          props: { content: '• Widget registry with error boundaries', size: 300 },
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
  },

  '/forms': {
    id: 'forms-page',
    title: 'Forms',
    path: '/forms',
    description: 'Interactive form demonstration',
    layout: {
      id: 'forms-root',
      type: 'container',
      props: { maxWidth: 'lg', padding: 'lg', margin: 'auto' },
      children: [
        {
          id: 'forms-stack',
          type: 'stack',
          props: { direction: 'vertical', gap: 'lg' },
          children: [
            {
              id: 'forms-header',
              type: 'text',
              props: { content: 'Contact Form Demo', size: 700, weight: 'bold' },
            },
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
      ],
    },
  },

  '/layouts': {
    id: 'layouts-page',
    title: 'Layouts',
    path: '/layouts',
    description: 'Layout widget demonstrations',
    layout: {
      id: 'layouts-root',
      type: 'container',
      props: { maxWidth: 'lg', padding: 'lg', margin: 'auto' },
      children: [
        {
          id: 'layouts-stack',
          type: 'stack',
          props: { direction: 'vertical', gap: 'lg' },
          children: [
            {
              id: 'layouts-header',
              type: 'text',
              props: { content: 'Layout Widgets', size: 700, weight: 'bold' },
            },
            {
              id: 'layouts-description',
              type: 'text',
              props: {
                content: 'Stack, Grid, and Container with spacing tokens for responsive structure',
                size: 400,
              },
            },
            {
              id: 'stack-demo-section',
              type: 'container',
              props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
              children: [
                {
                  id: 'stack-demo-content',
                  type: 'stack',
                  props: { direction: 'vertical', gap: 'md' },
                  children: [
                    {
                      id: 'stack-demo-title',
                      type: 'text',
                      props: { content: 'Stack Widget (Vertical)', size: 500, weight: 'semibold' },
                    },
                    {
                      id: 'stack-demo-buttons',
                      type: 'stack',
                      props: { direction: 'horizontal', gap: 'sm' },
                      children: [
                        {
                          id: 'stack-btn-1',
                          type: 'button',
                          props: { label: 'Action 1', appearance: 'primary' },
                        },
                        {
                          id: 'stack-btn-2',
                          type: 'button',
                          props: { label: 'Action 2', appearance: 'secondary' },
                        },
                        {
                          id: 'stack-btn-3',
                          type: 'button',
                          props: { label: 'Action 3', appearance: 'secondary' },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'grid-demo-section',
              type: 'container',
              props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
              children: [
                {
                  id: 'grid-demo-content',
                  type: 'stack',
                  props: { direction: 'vertical', gap: 'md' },
                  children: [
                    {
                      id: 'grid-demo-title',
                      type: 'text',
                      props: { content: 'Grid Widget (3 columns)', size: 500, weight: 'semibold' },
                    },
                    {
                      id: 'grid-demo',
                      type: 'grid',
                      props: { columns: 3, gap: 'md' },
                      children: [
                        {
                          id: 'grid-item-1',
                          type: 'container',
                          props: { padding: 'sm', background: 'neutral', border: true },
                          children: [
                            {
                              id: 'grid-text-1',
                              type: 'text',
                              props: { content: 'Grid Cell 1', size: 300 },
                            },
                          ],
                        },
                        {
                          id: 'grid-item-2',
                          type: 'container',
                          props: { padding: 'sm', background: 'neutral', border: true },
                          children: [
                            {
                              id: 'grid-text-2',
                              type: 'text',
                              props: { content: 'Grid Cell 2', size: 300 },
                            },
                          ],
                        },
                        {
                          id: 'grid-item-3',
                          type: 'container',
                          props: { padding: 'sm', background: 'neutral', border: true },
                          children: [
                            {
                              id: 'grid-text-3',
                              type: 'text',
                              props: { content: 'Grid Cell 3', size: 300 },
                            },
                          ],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'nav-demo-section',
              type: 'container',
              props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
              children: [
                {
                  id: 'nav-demo-content',
                  type: 'stack',
                  props: { direction: 'vertical', gap: 'md' },
                  children: [
                    {
                      id: 'nav-demo-title',
                      type: 'text',
                      props: { content: 'Navigation Examples', size: 500, weight: 'semibold' },
                    },
                    {
                      id: 'breadcrumb-demo',
                      type: 'breadcrumb',
                      props: {
                        maxDisplayedItems: 4,
                        items: [
                          { id: 'root', label: 'Home', href: '#/' },
                          { id: 'product', label: 'Product', href: '#/product' },
                          { id: 'feature', label: 'Layouts', href: '#/product/layouts' },
                          { id: 'details', label: 'Demo' },
                        ],
                      },
                    },
                    {
                      id: 'pivot-demo',
                      type: 'pivot',
                      props: {
                        defaultSelectedKey: 'stack',
                        items: [
                          { id: 'stack', label: 'Stack' },
                          { id: 'grid', label: 'Grid' },
                          { id: 'container', label: 'Container' },
                        ],
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },

  '/theming': {
    id: 'theming-page',
    title: 'Theming',
    path: '/theming',
    description: 'Theme switching demonstration',
    layout: {
      id: 'theming-root',
      type: 'container',
      props: { maxWidth: 'lg', padding: 'lg', margin: 'auto' },
      children: [
        {
          id: 'theming-stack',
          type: 'stack',
          props: { direction: 'vertical', gap: 'lg' },
          children: [
            {
              id: 'theming-header',
              type: 'text',
              props: { content: 'Theming Demo', size: 700, weight: 'bold' },
            },
            {
              id: 'theming-description',
              type: 'text',
              props: {
                content: 'Switch between light and dark Fluent UI themes using actions',
                size: 400,
              },
            },
            {
              id: 'theming-card',
              type: 'container',
              props: { padding: 'md', background: 'subtle', border: true, borderRadius: 'md' },
              children: [
                {
                  id: 'theming-actions',
                  type: 'stack',
                  props: { direction: 'horizontal', gap: 'sm' },
                  children: [
                    {
                      id: 'set-light-btn',
                      type: 'button',
                      props: {
                        label: 'Set Light',
                        appearance: 'secondary',
                        action: 'set-theme',
                        actionData: 'light',
                      },
                    },
                    {
                      id: 'set-dark-btn',
                      type: 'button',
                      props: {
                        label: 'Set Dark',
                        appearance: 'secondary',
                        action: 'set-theme',
                        actionData: 'dark',
                      },
                    },
                    {
                      id: 'toggle-theme-btn',
                      type: 'button',
                      props: {
                        label: 'Toggle Theme',
                        appearance: 'primary',
                        action: 'toggle-theme',
                      },
                    },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  },
}

/**
 * PageRouter component - switches between pages based on navigation context
 */
function PageRouter() {
  const { path } = useNavigation()

  // Find the page matching current path, default to overview
  const currentPage = PAGES[path] ?? PAGES['/overview']

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Shared navigation bar - in production this would be part of a shell layout */}
      <div
        style={{
          borderBottom: '1px solid #e0e0e0',
          marginBottom: '24px',
          padding: '16px 24px',
          background: '#fafafa',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <strong style={{ marginRight: '16px' }}>FluentForms</strong>
            {['Overview', 'Forms', 'Layouts', 'Data Demo', 'Theming'].map((label, idx) => {
              const pagePath = `/${label.toLowerCase().replace(/\s+/g, '-')}`
              const isActive = path === pagePath
              return (
                <button
                  key={idx}
                  onClick={() => {
                    // Navigation handled by TopNav widget in page layouts
                    console.log(`Navigate to ${pagePath}`)
                  }}
                  style={{
                    padding: '8px 16px',
                    border: 'none',
                    background: isActive ? '#0078d4' : 'transparent',
                    color: isActive ? 'white' : '#323130',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    fontWeight: isActive ? '600' : '400',
                  }}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Render the current page */}
      <PageRenderer page={currentPage} />

          {/* Show data demo component on data-demo page */}
          {path === '/data-demo' && (
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 24px' }}>
              <div
                style={{
                  padding: '16px',
                  background: '#fafafa',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                }}
              >
                <DataDemoComponent />
              </div>
            </div>
          )}
          {/* Show theming demo component on theming page */}
          {path === '/theming' && (
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px 24px' }}>
              <div
                style={{
                  padding: '16px',
                  background: '#fafafa',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                }}
              >
                <ThemingDemoComponent />
              </div>
            </div>
          )}
    </div>
  )
}

function App() {
  return (
    <ThemeProviderWidget
      config={{ id: 'app-theme-provider', type: 'theme-provider', props: { theme: 'light' } }}
    >
      <NavigationProviderWidget
        config={{ id: 'app-nav-provider', type: 'navigation-provider', props: { defaultPath: '/overview' } }}
      >
        <PageRouter />
      </NavigationProviderWidget>
    </ThemeProviderWidget>
  )
}

export default App