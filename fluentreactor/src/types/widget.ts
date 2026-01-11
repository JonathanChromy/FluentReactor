import type { ReactNode, FC } from 'react'

/**
 * Widget category for organization and filtering
 */
export type WidgetCategory = 'display' | 'input' | 'layout' | 'navigation' | 'action'

/**
 * Base configuration that all widgets must have
 */
export interface BaseWidgetConfig {
  /** Unique identifier for this widget instance */
  id: string
  /** Widget type - matches registered widget type */
  type: string
  /** Widget-specific props */
  props?: Record<string, unknown>
  /** Nested child widget configurations */
  children?: BaseWidgetConfig[]
}

/**
 * Props passed to every widget component
 */
export interface WidgetProps<TConfig extends BaseWidgetConfig = BaseWidgetConfig> {
  /** The widget configuration */
  config: TConfig
  /** React children (for layout widgets) */
  children?: ReactNode
}

/**
 * Type for a widget component
 */
export type WidgetComponent<TConfig extends BaseWidgetConfig = BaseWidgetConfig> = 
  FC<WidgetProps<TConfig>>

/**
 * Metadata describing a registered widget
 */
export interface WidgetMetadata {
  /** Widget type identifier (must be unique) */
  type: string
  /** Human-readable name */
  displayName: string
  /** Description of what this widget does */
  description: string
  /** Category for organization */
  category: WidgetCategory
}

/**
 * Registry entry combining component and metadata
 */
export interface WidgetRegistryEntry<TConfig extends BaseWidgetConfig = BaseWidgetConfig> {
  component: WidgetComponent<TConfig>
  metadata: WidgetMetadata
}