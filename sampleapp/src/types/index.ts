export interface PageConfig {
  id: string
  title: string
  path: string
  layout: WidgetConfig
}

export interface WidgetConfig {
  id: string
  type: string
  props?: Record<string, any>
  children?: WidgetConfig[]
}
