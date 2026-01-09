import { Text } from '@fluentui/react-components'
import type { BaseWidgetConfig, WidgetProps } from '../types'
import { widgetRegistry } from '../lib'

/**
 * Configuration for TextWidget
 */
export interface TextWidgetConfig extends BaseWidgetConfig {
  type: 'text'
  props: {
    content: string
    size?: 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900 | 1000
    weight?: 'regular' | 'medium' | 'semibold' | 'bold'
    italic?: boolean
    align?: 'start' | 'center' | 'end'
  }
}

/**
 * TextWidget - Displays text using Fluent UI Text component
 */
export function TextWidget({ config }: WidgetProps<TextWidgetConfig>) {
  const { content, size, weight, italic, align } = config.props

  return (
    <Text
      size={size}
      weight={weight}
      italic={italic}
      align={align}
      block
    >
      {content}
    </Text>
  )
}

// Register the widget
widgetRegistry.register(TextWidget, {
  type: 'text',
  displayName: 'Text',
  description: 'Displays text content with configurable size, weight, and alignment',
  category: 'display',
})