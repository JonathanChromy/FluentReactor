import { Dropdown, Option, Label, useId } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for DropdownWidget
 */
export interface DropdownWidgetConfig extends BaseWidgetConfig {
  type: 'dropdown'
  props: {
    name: string
    label?: string
    placeholder?: string
    options: Array<{ value: string; label: string }>
    defaultValue?: string
    disabled?: boolean
    multiselect?: boolean
  }
}

/**
 * DropdownWidget - Dropdown selection using Fluent UI Dropdown component
 */
export function DropdownWidget({ config }: WidgetProps<DropdownWidgetConfig>) {
  const { name, label, placeholder, options, defaultValue, disabled, multiselect } = config.props
  const dropdownId = useId('dropdown-')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <Label htmlFor={dropdownId}>{label}</Label>}
      <Dropdown
        id={dropdownId}
        name={name}
        placeholder={placeholder}
        defaultValue={defaultValue}
        defaultSelectedOptions={defaultValue ? [defaultValue] : undefined}
        disabled={disabled}
        multiselect={multiselect}
      >
        {options.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
      </Dropdown>
    </div>
  )
}

// Register the widget
widgetRegistry.register(DropdownWidget, {
  type: 'dropdown',
  displayName: 'Dropdown',
  description: 'Dropdown selection with single or multi-select support',
  category: 'input',
})
