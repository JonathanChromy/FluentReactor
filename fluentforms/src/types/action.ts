/**
 * Context passed to action handlers
 */
export interface ActionContext {
  /** Optional data to pass to the action */
  data?: unknown
  /** Navigation function to change routes */
  navigate?: (path: string) => void
  /** Form data for form submit actions */
  formData?: unknown
  /** Theme setter provided by ThemeProviderWidget */
  setTheme?: (name: string) => void
  /** Theme toggle provided by ThemeProviderWidget */
  toggleTheme?: () => void
}

/**
 * Action handler function signature
 */
export type ActionHandler = (context: ActionContext) => void | Promise<void>
