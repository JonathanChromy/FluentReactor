import { Tab, TabList, type TabListProps } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'
import { useNavigation } from '../lib/navigation'

/**
 * Configuration for TopNavWidget
 */
export interface TopNavWidgetConfig extends BaseWidgetConfig {
  type: 'top-nav'
  props: {
    items: Array<{ id: string; label: string; icon?: string; disabled?: boolean }>
    selectedKey?: string
    defaultSelectedKey?: string
    onSelectAction?: string
    appearance?: 'transparent' | 'subtle' | 'neutral'
  }
}

/**
 * TopNavWidget - horizontal navigation using Fluent UI TabList
 */
export function TopNavWidget({ config }: WidgetProps<TopNavWidgetConfig>) {
  const {
    items = [],
    selectedKey,
    defaultSelectedKey,
    onSelectAction,
    appearance,
  } = config.props ?? {}

  const navigation = useNavigation()

  const resolvedAppearance: TabListProps['appearance'] = appearance === 'neutral' ? 'subtle' : appearance

  const handleTabSelect: TabListProps['onTabSelect'] = (_event, data) => {
    const nextValue = String(data.value)
    navigation.setPath(nextValue)
    console.log(`TopNav "${config.id}" selected: ${nextValue}${onSelectAction ? ` (action: ${onSelectAction})` : ''}`)
  }

  const selectionProps: Partial<TabListProps> = {}
  const navSelected = navigation.path || selectedKey
  if (navSelected !== undefined) {
    selectionProps.selectedValue = navSelected
  } else if (defaultSelectedKey !== undefined) {
    selectionProps.defaultSelectedValue = defaultSelectedKey
  }

  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <TabList
        appearance={resolvedAppearance}
        {...selectionProps}
        onTabSelect={handleTabSelect}
      >
        {items.map((item) => (
          <Tab key={item.id} value={item.id} disabled={item.disabled}>
            {item.label}
          </Tab>
        ))}
      </TabList>
    </div>
  )
}

// Register the widget
widgetRegistry.register(TopNavWidget, {
  type: 'top-nav',
  displayName: 'Top Navigation',
  description: 'Horizontal navigation bar using tabs',
  category: 'navigation',
})