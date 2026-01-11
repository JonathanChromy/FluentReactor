import type { WidgetProps, BaseWidgetConfig } from '../types'
import { widgetRegistry } from '../lib'
import { ThemeProvider } from '../lib'

export interface ThemeProviderWidgetConfig extends BaseWidgetConfig {
  type: 'theme-provider'
  props?: {
    theme?: 'light' | 'dark' | string
    customThemes?: Record<string, any>
    allowToggle?: boolean
  }
}

/**
 * ThemeProviderWidget - supplies Fluent UI theme context to children.
 */
export function ThemeProviderWidget({ config, children }: WidgetProps<ThemeProviderWidgetConfig>) {
  const theme = config.props?.theme ?? 'light'
  const customThemes = config.props?.customThemes
  // allowToggle is handled by actions via useTheme; provider always exposes toggle

  return (
    <ThemeProvider theme={theme} customThemes={customThemes}>{children}</ThemeProvider>
  )
}

// Register the widget
widgetRegistry.register(ThemeProviderWidget, {
  type: 'theme-provider',
  displayName: 'Theme Provider',
  description: 'Provides Fluent UI theming (light/dark/custom) to descendants',
  category: 'foundation',
})
