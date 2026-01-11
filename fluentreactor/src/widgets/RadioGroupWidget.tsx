import { RadioGroup, Radio, Label, useId } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for RadioGroupWidget
 */
export interface RadioGroupWidgetConfig extends BaseWidgetConfig {
  type: 'radio-group'
  props: {
    name: string
    label?: string
    options: Array<{ value: string; label: string }>
    defaultValue?: string
    layout?: 'horizontal' | 'vertical'
    disabled?: boolean
  }
}

/**
 * RadioGroupWidget - Radio button group using Fluent UI RadioGroup component
 */
export function RadioGroupWidget({ config }: WidgetProps<RadioGroupWidgetConfig>) {
  const { name, label, options, defaultValue, layout = 'vertical', disabled } = config.props
  const groupId = useId('radio-group-')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
      {label && <Label id={groupId}>{label}</Label>}
      <RadioGroup
        name={name}
        defaultValue={defaultValue}
        layout={layout}
        disabled={disabled}
        aria-labelledby={label ? groupId : undefined}
      >
        {options.map((option) => (
          <Radio key={option.value} value={option.value} label={option.label} />
        ))}
      </RadioGroup>
    </div>
  )
}

// Register the widget
widgetRegistry.register(RadioGroupWidget, {
  type: 'radio-group',
  displayName: 'Radio Group',
  description: 'Radio button group for single selection from options',
  category: 'input',
})
