import { Input, Label, useId } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for InputWidget
 */
export interface InputWidgetConfig extends BaseWidgetConfig {
  type: 'input'
  props: {
    name: string
    label?: string
    placeholder?: string
    type?: 'text' | 'password' | 'email' | 'number' | 'tel' | 'url'
    defaultValue?: string
    disabled?: boolean
    required?: boolean
    size?: 'small' | 'medium' | 'large'
  }
}

/**
 * InputWidget - Text/number input using Fluent UI Input component
 */
export function InputWidget({ config }: WidgetProps<InputWidgetConfig>) {
  const { name, label, placeholder, type = 'text', defaultValue, disabled, required, size } = config.props
  const inputId = useId('input-')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && (
        <Label htmlFor={inputId} required={required}>
          {label}
        </Label>
      )}
      <Input
        id={inputId}
        name={name}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        disabled={disabled}
        required={required}
        size={size}
      />
    </div>
  )
}

// Register the widget
widgetRegistry.register(InputWidget, {
  type: 'input',
  displayName: 'Input',
  description: 'Text or number input field with label support',
  category: 'input',
})
