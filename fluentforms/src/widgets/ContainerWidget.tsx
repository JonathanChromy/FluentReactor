import type { CSSProperties, ReactNode } from 'react'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Spacing token to pixel value mapping
 */
const spacingMap = {
  none: '0',
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
} as const

/**
 * Max width token to pixel value mapping
 */
const maxWidthMap = {
  sm: '480px',
  md: '640px',
  lg: '960px',
  xl: '1200px',
  full: '100%',
} as const

/**
 * Border radius token to pixel value mapping
 */
const borderRadiusMap = {
  none: '0',
  sm: '4px',
  md: '8px',
  lg: '16px',
} as const

/**
 * Background color mapping
 */
const backgroundMap = {
  none: 'transparent',
  subtle: '#fafafa',
  muted: '#f0f0f0',
} as const

type SpacingToken = keyof typeof spacingMap
type MaxWidthToken = keyof typeof maxWidthMap
type BorderRadiusToken = keyof typeof borderRadiusMap
type BackgroundToken = keyof typeof backgroundMap

/**
 * Configuration for ContainerWidget
 */
export interface ContainerWidgetConfig extends BaseWidgetConfig {
  type: 'container'
  props: {
    maxWidth?: MaxWidthToken
    padding?: SpacingToken
    margin?: SpacingToken | 'auto'
    background?: BackgroundToken
    border?: boolean
    borderRadius?: BorderRadiusToken
  }
}

/**
 * ContainerWidget - Container for spacing, max-width, and styling
 */
export function ContainerWidget({ config, children }: WidgetProps<ContainerWidgetConfig>): ReactNode {
  const { 
    maxWidth = 'full',
    padding = 'none',
    margin = 'none',
    background = 'none',
    border = false,
    borderRadius = 'none',
  } = config.props ?? {}

  const style: CSSProperties = {
    maxWidth: maxWidthMap[maxWidth],
    padding: spacingMap[padding],
    margin: margin === 'auto' ? '0 auto' : spacingMap[margin],
    backgroundColor: backgroundMap[background],
    border: border ? '1px solid #e0e0e0' : 'none',
    borderRadius: borderRadiusMap[borderRadius],
    boxSizing: 'border-box',
  }

  return (
    <div style={style}>
      {children}
    </div>
  )
}

// Register the widget
widgetRegistry.register(ContainerWidget, {
  type: 'container',
  displayName: 'Container',
  description: 'Container for spacing, max-width, and background styling',
  category: 'layout',
})