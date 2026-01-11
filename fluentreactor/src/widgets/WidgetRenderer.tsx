import { Component, type ReactNode, type ErrorInfo } from 'react'
import { Text } from '@fluentui/react-components'
import type { BaseWidgetConfig } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Props for the WidgetRenderer component
 */
interface WidgetRendererProps {
  /** Widget configuration to render */
  config: BaseWidgetConfig
}

/**
 * Error boundary state
 */
interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

/**
 * Error boundary for catching widget rendering errors
 */
class WidgetErrorBoundary extends Component<
  { children: ReactNode; widgetType: string },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; widgetType: string }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(`Widget "${this.props.widgetType}" rendering error:`, error, errorInfo)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div style={{ 
          padding: '8px', 
          border: '1px solid #d13438', 
          borderRadius: '4px',
          backgroundColor: '#fde7e9' 
        }}>
          <Text style={{ color: '#d13438' }}>
            Error rendering widget "{this.props.widgetType}"
          </Text>
        </div>
      )
    }

    return this.props.children
  }
}

/**
 * Fallback component for unknown widget types
 */
function UnknownWidget({ type }: { type: string }) {
  return (
    <div style={{ 
      padding: '8px', 
      border: '1px dashed #8a8886', 
      borderRadius: '4px',
      backgroundColor: '#f3f2f1' 
    }}>
      <Text style={{ color: '#605e5c' }}>
        Unknown widget type: "{type}"
      </Text>
    </div>
  )
}

/**
 * Renders a widget from its JSON configuration.
 * Looks up the widget component in the registry and renders it with the config.
 * Handles unknown types gracefully with a fallback UI.
 */
export function WidgetRenderer({ config }: WidgetRendererProps): ReactNode {
  const entry = widgetRegistry.get(config.type)

  // Handle unknown widget type
  if (!entry) {
    return <UnknownWidget type={config.type} />
  }

  const { component: WidgetComponent } = entry

  // Render children recursively if present
  const renderedChildren = config.children?.map((childConfig) => (
    <WidgetRenderer key={childConfig.id} config={childConfig} />
  ))

  return (
    <WidgetErrorBoundary widgetType={config.type}>
      <WidgetComponent config={config}>
        {renderedChildren}
      </WidgetComponent>
    </WidgetErrorBoundary>
  )
}