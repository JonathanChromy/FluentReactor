import type { WidgetProps, BaseWidgetConfig } from '../types'
import { widgetRegistry } from '../lib'
import { NavigationProvider } from '../lib/navigation'

export interface NavigationProviderWidgetConfig extends BaseWidgetConfig {
  type: 'navigation-provider'
  props?: {
    defaultPath?: string
  }
}

/**
 * NavigationProviderWidget - supplies navigation context (path + setter) to children.
 */
export function NavigationProviderWidget({ config, children }: WidgetProps<NavigationProviderWidgetConfig>) {
  const defaultPath = config.props?.defaultPath ?? '/'

  return <NavigationProvider defaultPath={defaultPath}>{children}</NavigationProvider>
}

// Register the widget
widgetRegistry.register(NavigationProviderWidget, {
  type: 'navigation-provider',
  displayName: 'Navigation Provider',
  description: 'Provides navigation path context to descendant widgets',
  category: 'navigation',
})