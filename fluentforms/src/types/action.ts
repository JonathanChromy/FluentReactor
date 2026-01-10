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
}

/**
 * Action handler function signature
 */
export type ActionHandler = (context: ActionContext) => void | Promise<void>
