import type { ActionHandler, ActionContext } from '../types'

/**
 * Registry for action handlers.
 * Singleton pattern - use the exported `actionRegistry` instance.
 */
class ActionRegistry {
  private actions: Map<string, ActionHandler> = new Map()

  /**
   * Register an action handler.
   * @param name Unique action identifier
   * @param handler Function to execute when action is triggered
   * @throws Error if action name is already registered
   */
  register(name: string, handler: ActionHandler): void {
    if (this.actions.has(name)) {
      throw new Error(
        `Action "${name}" is already registered. ` +
        `Use a unique action identifier.`
      )
    }
    
    this.actions.set(name, handler)
  }

  /**
   * Get a registered action handler.
   * @returns The action handler or undefined if not found
   */
  get(name: string): ActionHandler | undefined {
    return this.actions.get(name)
  }

  /**
   * Check if an action is registered.
   */
  has(name: string): boolean {
    return this.actions.has(name)
  }

  /**
   * Execute an action with the provided context.
   * @param name Action identifier
   * @param context Context to pass to the action handler
   * @throws Error if action is not found
   */
  async execute(name: string, context: ActionContext = {}): Promise<void> {
    const handler = this.actions.get(name)
    
    if (!handler) {
      console.error(`Action "${name}" not found in registry`)
      return
    }

    try {
      await handler(context)
    } catch (error) {
      console.error(`Error executing action "${name}":`, error)
      throw error
    }
  }

  /**
   * Get list of all registered action names.
   */
  getActionNames(): string[] {
    return Array.from(this.actions.keys())
  }

  /**
   * Clear all registered actions (useful for testing).
   */
  clear(): void {
    this.actions.clear()
  }
}

/**
 * Singleton action registry instance.
 * Use this to register and execute actions throughout the app.
 */
export const actionRegistry = new ActionRegistry()

// Register built-in actions
actionRegistry.register('navigate', ({ navigate, data }) => {
  if (navigate && typeof data === 'string') {
    navigate(data)
  } else {
    console.warn('navigate action requires navigate function and path string as data')
  }
})

actionRegistry.register('console.log', ({ data }) => {
  console.log('Action data:', data)
})

actionRegistry.register('alert', ({ data }) => {
  if (typeof data === 'string') {
    alert(data)
  } else {
    alert(JSON.stringify(data))
  }
})

// Theming actions
actionRegistry.register('set-theme', ({ data, setTheme }) => {
  if (typeof data === 'string' && setTheme) {
    setTheme(data)
  } else if (!setTheme) {
    console.warn('set-theme action requires ThemeProvider context (setTheme missing)')
  } else {
    console.warn('set-theme action requires a theme name string as data')
  }
})

actionRegistry.register('toggle-theme', ({ toggleTheme }) => {
  if (toggleTheme) {
    toggleTheme()
  } else {
    console.warn('toggle-theme action requires ThemeProvider context (toggleTheme missing)')
  }
})
