import { Button } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry, actionRegistry, useNavigation, useTheme } from '../lib'

/**
 * Configuration for ButtonWidget
 */
export interface ButtonWidgetConfig extends BaseWidgetConfig {
  type: 'button'
  props: {
    label: string
    appearance?: 'secondary' | 'primary' | 'outline' | 'subtle' | 'transparent'
    size?: 'small' | 'medium' | 'large'
    icon?: string  // For future icon support
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    onClick?: string  // Action identifier
    action?: string  // Action identifier (alias for onClick)
    actionData?: unknown  // Data to pass to action
  }
}

/**
 * ButtonWidget - Displays a button using Fluent UI Button component
 */
export function ButtonWidget({ config }: WidgetProps<ButtonWidgetConfig>) {
  const { label, appearance, size, disabled, type, onClick, action, actionData } = config.props
  const { navigate } = useNavigation()
  const { setTheme, toggleTheme } = useTheme()

  const handleClick = () => {
    const actionName = action || onClick
    
    if (actionName) {
      actionRegistry.execute(actionName, {
        data: actionData,
        navigate,
        setTheme,
        toggleTheme,
      })
    } else {
      console.log(`Button "${config.id}" clicked`)
    }
  }

  return (
    <Button
      appearance={appearance}
      size={size}
      disabled={disabled}
      type={type}
      onClick={handleClick}
    >
      {label}
    </Button>
  )
}

// Register the widget
widgetRegistry.register(ButtonWidget, {
  type: 'button',
  displayName: 'Button',
  description: 'Interactive button with configurable appearance and size',
  category: 'action',
})
