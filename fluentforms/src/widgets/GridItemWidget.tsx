import type { CSSProperties, ReactNode } from 'react'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for GridItemWidget
 */
export interface GridItemWidgetConfig extends BaseWidgetConfig {
  type: 'grid-item'
  props: {
    column?: string  // grid-column value (e.g., "1", "1 / 3", "span 2")
    row?: string     // grid-row value (e.g., "1", "1 / 3", "span 2")
    alignSelf?: 'start' | 'center' | 'end' | 'stretch'
    justifySelf?: 'start' | 'center' | 'end' | 'stretch'
  }
}

/**
 * GridItemWidget - Controls individual grid cell placement
 */
export function GridItemWidget({ config, children }: WidgetProps<GridItemWidgetConfig>): ReactNode {
  const {
    column,
    row,
    alignSelf,
    justifySelf,
  } = config.props ?? {}

  const style: CSSProperties = {
    gridColumn: column,
    gridRow: row,
    alignSelf,
    justifySelf,
  }

  return (
    <div style={style}>
      {children}
    </div>
  )
}

// Register the widget
widgetRegistry.register(GridItemWidget, {
  type: 'grid-item',
  displayName: 'Grid Item',
  description: 'Controls placement and spanning within a grid layout',
  category: 'layout',
})
