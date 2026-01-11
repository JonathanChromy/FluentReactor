import { Component, type ReactNode, type ErrorInfo } from 'react'
import { Text } from '@fluentui/react-components'
import type { PageConfig } from '../types'
import { WidgetRenderer } from '../widgets'

/**
 * Error boundary state for page-level errors
 */
interface PageErrorBoundaryState {
  hasError: boolean
  error?: Error
}

/**
 * Error boundary for catching page rendering errors
 */
class PageErrorBoundary extends Component<
  { children: ReactNode; pageId: string },
  PageErrorBoundaryState
> {
  constructor(props: { children: ReactNode; pageId: string }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): PageErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.error(`Page "${this.props.pageId}" rendering error:`, error, errorInfo)
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: '24px',
            border: '1px solid #d13438',
            borderRadius: '8px',
            backgroundColor: '#fde7e9',
            textAlign: 'center',
          }}
        >
          <Text size={500} weight="semibold" style={{ color: '#d13438' }} block>
            Error rendering page "{this.props.pageId}"
          </Text>
          <Text size={300} style={{ color: '#a4262c', marginTop: '8px' }} block>
            {this.state.error?.message || 'An unexpected error occurred'}
          </Text>
        </div>
      )
    }

    return this.props.children
  }
}

/**
 * Props for PageRenderer
 */
interface PageRendererProps {
  /** Page configuration to render */
  page: PageConfig
}

/**
 * Renders a page from its configuration.
 * Pages are composed of widgets and rendered via the existing WidgetRenderer.
 * Includes page-level error boundary for resilience.
 */
export function PageRenderer({ page }: PageRendererProps): ReactNode {
  // Optional: Show loading skeleton for async page data (future-ready)
  if (page.loading) {
    return (
      <div
        style={{
          padding: '24px',
          border: '1px dashed #8a8886',
          borderRadius: '8px',
          backgroundColor: '#f3f2f1',
          textAlign: 'center',
        }}
      >
        <Text size={400} style={{ color: '#605e5c' }}>
          Loading page "{page.title}"...
        </Text>
      </div>
    )
  }

  return (
    <PageErrorBoundary pageId={page.id}>
      <WidgetRenderer config={page.layout} />
    </PageErrorBoundary>
  )
}
