import { Breadcrumb, BreadcrumbButton, BreadcrumbItem } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for BreadcrumbWidget
 */
export interface BreadcrumbWidgetConfig extends BaseWidgetConfig {
  type: 'breadcrumb'
  props: {
    items: Array<{ id: string; label: string; href?: string }>
    maxDisplayedItems?: number
  }
}

/**
 * BreadcrumbWidget - renders navigational trail
 */
export function BreadcrumbWidget({ config }: WidgetProps<BreadcrumbWidgetConfig>) {
  const { items = [], maxDisplayedItems } = config.props ?? {}

  const handleClick = (id: string) => {
    console.log(`Breadcrumb "${config.id}" selected: ${id}`)
  }

  return (
    <Breadcrumb maxDisplayedItems={maxDisplayedItems}>
      {items.map((item, index) => (
        <BreadcrumbItem key={item.id}>
          <BreadcrumbButton
            href={item.href}
            current={index === items.length - 1}
            onClick={() => handleClick(item.id)}
          >
            {item.label}
          </BreadcrumbButton>
        </BreadcrumbItem>
      ))}
    </Breadcrumb>
  )
}

// Register the widget
widgetRegistry.register(BreadcrumbWidget, {
  type: 'breadcrumb',
  displayName: 'Breadcrumb',
  description: 'Shows hierarchical navigation trail',
  category: 'navigation',
})