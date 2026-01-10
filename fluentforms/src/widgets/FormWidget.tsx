import { FormProvider, useForm, useWatch } from 'react-hook-form'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { WidgetRenderer } from './WidgetRenderer'
import { widgetRegistry, actionRegistry, useNavigation } from '../lib'

/**
 * Configuration for FormWidget
 */
export interface FormWidgetConfig extends BaseWidgetConfig {
  type: 'form'
  props: {
    /** Action to execute on form submission */
    onSubmit?: string
    /** Default values for the form */
    defaultValues?: Record<string, unknown>
    /** Show live form values for debugging */
    debug?: boolean
  }
}

/**
 * FormWidget - Provides React Hook Form context and renders child widgets inside a form.
 */
export function FormWidget({ config }: WidgetProps<FormWidgetConfig>) {
  const { onSubmit, defaultValues, debug } = config.props
  const { navigate } = useNavigation()

  const form = useForm({ defaultValues })
  const values = useWatch({ control: form.control })

  const handleSubmit = form.handleSubmit((data) => {
    if (onSubmit) {
      actionRegistry.execute(onSubmit, { 
        formData: data, 
        navigate 
      })
    } else {
      console.log(`Form "${config.id}" submitted:`, data)
    }
  })

  return (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
      >
        {config.children?.map((childConfig) => (
          <WidgetRenderer key={childConfig.id} config={childConfig} />
        ))}
      </form>

      {debug && (
        <pre
          style={{
            marginTop: '8px',
            padding: '8px',
            border: '1px solid #d2d0ce',
            borderRadius: '4px',
            backgroundColor: '#f3f2f1',
            fontSize: '12px',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}
        >
          {JSON.stringify(values, null, 2)}
        </pre>
      )}
    </FormProvider>
  )
}

// Register the widget
widgetRegistry.register(FormWidget, {
  type: 'form',
  displayName: 'Form',
  description: 'Provides form context and handles submission for child fields',
  category: 'layout',
})