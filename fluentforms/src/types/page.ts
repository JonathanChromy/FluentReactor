import type { BaseWidgetConfig } from './widget'

/**
 * Page configuration that defines a single page in the application.
 * Pages are composed of widgets and rendered via the existing WidgetRenderer.
 */
export interface PageConfig {
  /** Unique identifier for the page */
  id: string
  /** Page title (for display in navigation, browser title, etc.) */
  title: string
  /** Route path for this page (e.g., '/overview', '/forms/builder') */
  path: string
  /** Root widget configuration that defines the page layout */
  layout: BaseWidgetConfig
  /** Optional description for metadata or tooltips */
  description?: string
  /** Optional permissions/roles required to access this page */
  permissions?: string[]
  /** Optional loading state indicator */
  loading?: boolean
}
