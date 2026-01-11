import { Checkbox } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for CheckboxWidget
 */
export interface CheckboxWidgetConfig extends BaseWidgetConfig {
  type: 'checkbox'
  props: {
    name: string
    label: string
    defaultChecked?: boolean
    disabled?: boolean
  }
}

/**
 * CheckboxWidget - Checkbox input using Fluent UI Checkbox component
 */
export function CheckboxWidget({ config }: WidgetProps<CheckboxWidgetConfig>) {
  const { name, label, defaultChecked, disabled } = config.props

  return (
    <Checkbox
      name={name}
      label={label}
      defaultChecked={defaultChecked}
      disabled={disabled}
    />
  )
}

// Register the widget
widgetRegistry.register(CheckboxWidget, {
  type: 'checkbox',
  displayName: 'Checkbox',
  description: 'Checkbox input with label',
  category: 'input',
})
