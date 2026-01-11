import { Tab, TabList, type TabListProps } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for PivotWidget
 */
export interface PivotWidgetConfig extends BaseWidgetConfig {
  type: 'pivot'
  props: {
    items: Array<{ id: string; label: string; icon?: string; disabled?: boolean }>
    selectedKey?: string
    defaultSelectedKey?: string
    onSelectAction?: string
    orientation?: 'horizontal' | 'vertical'
  }
}

/**
 * PivotWidget - tabbed navigation for section switching
 */
export function PivotWidget({ config }: WidgetProps<PivotWidgetConfig>) {
  const {
    items = [],
    selectedKey,
    defaultSelectedKey,
    onSelectAction,
    orientation = 'horizontal',
  } = config.props ?? {}

  const handleTabSelect: TabListProps['onTabSelect'] = (_event, data) => {
    console.log(`Pivot "${config.id}" selected: ${String(data.value)}${onSelectAction ? ` (action: ${onSelectAction})` : ''}`)
  }

  const selectionProps: Partial<TabListProps> = {}
  if (selectedKey !== undefined) {
    selectionProps.selectedValue = selectedKey
  } else if (defaultSelectedKey !== undefined) {
    selectionProps.defaultSelectedValue = defaultSelectedKey
  }

  return (
    <TabList
      appearance="subtle"
      orientation={orientation}
      {...selectionProps}
      onTabSelect={handleTabSelect}
    >
      {items.map((item) => (
        <Tab key={item.id} value={item.id} disabled={item.disabled}>
          {item.label}
        </Tab>
      ))}
    </TabList>
  )
}

// Register the widget
widgetRegistry.register(PivotWidget, {
  type: 'pivot',
  displayName: 'Pivot',
  description: 'Tabbed navigation for switching sections',
  category: 'navigation',
})