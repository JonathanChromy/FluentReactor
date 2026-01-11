import { Field, Text } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'
import { WidgetRenderer } from './WidgetRenderer'

/**
 * Configuration for FieldWidget
 */
export interface FieldWidgetConfig extends BaseWidgetConfig {
  type: 'field'
  props: {
    /** Field label text */
    label?: string
    /** Helper text displayed below the input */
    hint?: string
    /** Error message - displays in red when present */
    error?: string
    /** Shows required indicator (asterisk) on label */
    required?: boolean
    /** Orientation of label relative to input */
    orientation?: 'horizontal' | 'vertical'
  }
}

/**
 * FieldWidget - Wrapper providing consistent form field structure
 * 
 * Provides:
 * - Label with required indicator
 * - Child input widget(s)
 * - Hint text below input
 * - Error message display
 */
export function FieldWidget({ config, children }: WidgetProps<FieldWidgetConfig>) {
  const { label, hint, error, required, orientation = 'vertical' } = config.props

  // Determine validation state based on error presence
  const validationState = error ? 'error' : undefined
  const validationMessage = error || hint

  return (
    <Field
      label={label}
      required={required}
      orientation={orientation}
      validationState={validationState}
      validationMessage={validationMessage}
      hint={!error && hint ? undefined : undefined} // Fluent Field handles this via validationMessage
    >
      {/* Render child widgets (the actual input) */}
      {config.children?.map((childConfig) => (
        <WidgetRenderer key={childConfig.id} config={childConfig} />
      ))}
      {children}
    </Field>
  )
}

// Register the widget
widgetRegistry.register(FieldWidget, {
  type: 'field',
  displayName: 'Field',
  description: 'Form field wrapper with label, hint, and error display',
  category: 'input',
})
