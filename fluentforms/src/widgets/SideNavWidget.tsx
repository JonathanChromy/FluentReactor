import { Tree, TreeItem, TreeItemLayout, type TreeProps } from '@fluentui/react-components'
import type { ReactNode } from 'react'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry, useNavigation } from '../lib'

interface SideNavItemConfig {
  id: string
  label: string
  path: string
  children?: SideNavItemConfig[]
}

export interface SideNavWidgetConfig extends BaseWidgetConfig {
  type: 'side-nav'
  props: {
    items: SideNavItemConfig[]
    selectedPath?: string
  }
}

function collectBranchIds(items: SideNavItemConfig[], acc: Set<string>) {
  for (const item of items) {
    if (item.children && item.children.length > 0) {
      acc.add(item.path)
      collectBranchIds(item.children, acc)
    }
  }
  return acc
}

function renderItems(items: SideNavItemConfig[]): ReactNode {
  return items.map((item) => {
    const hasChildren = !!item.children?.length
    return (
      <TreeItem key={item.id} itemType={hasChildren ? 'branch' : 'leaf'} value={item.path}>
        <TreeItemLayout>{item.label}</TreeItemLayout>
        {hasChildren ? <Tree>{renderItems(item.children!)}</Tree> : null}
      </TreeItem>
    )
  })
}

/**
 * SideNavWidget - hierarchical side navigation bound to navigation context.
 */
export function SideNavWidget({ config }: WidgetProps<SideNavWidgetConfig>) {
  const { items = [], selectedPath } = config.props ?? { items: [] }
  const navigation = useNavigation()

  const currentPath = navigation.path || selectedPath || items[0]?.path || '/'

  const handleSelectionChange: TreeProps['onSelectionChange'] = (_event, data) => {
    const next = Array.from(data.selectedItems ?? [])[0]
    if (typeof next === 'string') {
      navigation.setPath(next)
      console.log(`SideNav "${config.id}" selected path: ${next}`)
    }
  }

  const defaultOpenItems = collectBranchIds(items, new Set<string>())

  return (
    <Tree
      aria-label="Side navigation"
      selectionMode="single"
      selectedItems={new Set([currentPath])}
      defaultOpenItems={defaultOpenItems}
      onSelectionChange={handleSelectionChange}
    >
      {renderItems(items)}
    </Tree>
  )
}

// Register the widget
widgetRegistry.register(SideNavWidget, {
  type: 'side-nav',
  displayName: 'Side Navigation',
  description: 'Hierarchical side navigation linked to navigation context',
  category: 'navigation',
})