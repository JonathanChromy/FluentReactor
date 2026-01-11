import type {
  BaseWidgetConfig,
  WidgetComponent,
  WidgetMetadata,
  WidgetRegistryEntry,
  WidgetCategory,
} from '../types'

/**
 * Registry for widget components and their metadata.
 * Singleton pattern - use the exported `widgetRegistry` instance.
 */
class WidgetRegistry {
  private widgets: Map<string, WidgetRegistryEntry> = new Map()

  /**
   * Register a widget component with its metadata.
   * @throws Error if widget type is already registered
   */
  register<TConfig extends BaseWidgetConfig>(
    component: WidgetComponent<TConfig>,
    metadata: WidgetMetadata
  ): void {
    if (this.widgets.has(metadata.type)) {
      throw new Error(
        `Widget type "${metadata.type}" is already registered. ` +
        `Use a unique type identifier.`
      )
    }
    
    this.widgets.set(metadata.type, {
      component: component as WidgetComponent,
      metadata,
    })
  }

  /**
   * Get a registered widget by type.
   * @returns The widget entry or undefined if not found
   */
  get(type: string): WidgetRegistryEntry | undefined {
    return this.widgets.get(type)
  }

  /**
   * Check if a widget type is registered.
   */
  has(type: string): boolean {
    return this.widgets.has(type)
  }

  /**
   * Get all registered widgets.
   */
  getAll(): Map<string, WidgetRegistryEntry> {
    return new Map(this.widgets)
  }

  /**
   * Get all widgets in a specific category.
   */
  getByCategory(category: WidgetCategory): WidgetRegistryEntry[] {
    const results: WidgetRegistryEntry[] = []
    for (const entry of this.widgets.values()) {
      if (entry.metadata.category === category) {
        results.push(entry)
      }
    }
    return results
  }

  /**
   * Get list of all registered widget types.
   */
  getTypes(): string[] {
    return Array.from(this.widgets.keys())
  }

  /**
   * Clear all registered widgets (useful for testing).
   */
  clear(): void {
    this.widgets.clear()
  }
}

/**
 * Singleton widget registry instance.
 * Use this to register and retrieve widgets throughout the app.
 */
export const widgetRegistry = new WidgetRegistry()