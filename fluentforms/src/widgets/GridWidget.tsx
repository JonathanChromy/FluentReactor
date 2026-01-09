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

type SpacingToken = keyof typeof spacingMap

/**
 * Configuration for GridWidget
 */
export interface GridWidgetConfig extends BaseWidgetConfig {
  type: 'grid'
  props: {
    columns?: number | string  // number for equal columns, string for template
    rows?: string  // grid-template-rows value
    gap?: SpacingToken
    columnGap?: SpacingToken
    rowGap?: SpacingToken
    alignItems?: 'start' | 'center' | 'end' | 'stretch'
    justifyItems?: 'start' | 'center' | 'end' | 'stretch'
  }
}

/**
 * GridWidget - CSS Grid layout for multi-column layouts
 */
export function GridWidget({ config, children }: WidgetProps<GridWidgetConfig>): ReactNode {
  const {
    columns = 1,
    rows,
    gap = 'none',
    columnGap,
    rowGap,
    alignItems = 'stretch',
    justifyItems = 'stretch',
  } = config.props ?? {}

  // Generate grid-template-columns
  const gridTemplateColumns = typeof columns === 'number'
    ? `repeat(${columns}, 1fr)`
    : columns

  const style: CSSProperties = {
    display: 'grid',
    gridTemplateColumns,
    gridTemplateRows: rows,
    gap: spacingMap[gap],
    columnGap: columnGap ? spacingMap[columnGap] : undefined,
    rowGap: rowGap ? spacingMap[rowGap] : undefined,
    alignItems,
    justifyItems,
  }

  return (
    <div style={style}>
      {children}
    </div>
  )
}

// Register the widget
widgetRegistry.register(GridWidget, {
  type: 'grid',
  displayName: 'Grid',
  description: 'CSS Grid layout for multi-column and responsive layouts',
  category: 'layout',
})
