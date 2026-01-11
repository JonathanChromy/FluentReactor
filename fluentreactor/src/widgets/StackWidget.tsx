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
 * Configuration for StackWidget
 */
export interface StackWidgetConfig extends BaseWidgetConfig {
  type: 'stack'
  props: {
    direction?: 'vertical' | 'horizontal'
    gap?: SpacingToken
    align?: 'start' | 'center' | 'end' | 'stretch'
    justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around'
    wrap?: boolean
    padding?: SpacingToken
  }
}

/**
 * Map alignment values to CSS
 */
function mapAlign(align?: string): string {
  switch (align) {
    case 'start': return 'flex-start'
    case 'end': return 'flex-end'
    case 'center': return 'center'
    case 'stretch': return 'stretch'
    default: return 'stretch'
  }
}

function mapJustify(justify?: string): string {
  switch (justify) {
    case 'start': return 'flex-start'
    case 'end': return 'flex-end'
    case 'center': return 'center'
    case 'space-between': return 'space-between'
    case 'space-around': return 'space-around'
    default: return 'flex-start'
  }
}

/**
 * StackWidget - Flex layout container for vertical/horizontal stacking
 */
export function StackWidget({ config, children }: WidgetProps<StackWidgetConfig>): ReactNode {
  const { 
    direction = 'vertical', 
    gap = 'none', 
    align, 
    justify, 
    wrap = false,
    padding = 'none',
  } = config.props ?? {}

  const style: CSSProperties = {
    display: 'flex',
    flexDirection: direction === 'vertical' ? 'column' : 'row',
    gap: spacingMap[gap],
    alignItems: mapAlign(align),
    justifyContent: mapJustify(justify),
    flexWrap: wrap ? 'wrap' : 'nowrap',
    padding: spacingMap[padding],
  }

  return (
    <div style={style}>
      {children}
    </div>
  )
}

// Register the widget
widgetRegistry.register(StackWidget, {
  type: 'stack',
  displayName: 'Stack',
  description: 'Flex layout container for vertical or horizontal stacking of children',
  category: 'layout',
})