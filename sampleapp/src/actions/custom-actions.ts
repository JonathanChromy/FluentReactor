// Register custom actions
// These are simple handlers that demonstrate form submission and navigation

export function registerCustomActions(actionRegistry: any) {
  // Register submit-contact-form action
  actionRegistry.register('submit-contact-form', async ({ formData }: any) => {
    console.log('Contact form submitted:', formData)
    alert('Thank you for your message! We will get back to you soon.')
  })

  // Register reset-form action
  actionRegistry.register('reset-form', async () => {
    console.log('Form reset')
  })

  // Register navigate action (if not already registered)
  if (!actionRegistry.get('navigate')) {
    actionRegistry.register('navigate', async ({ actionData }: any) => {
      // Navigation is handled by the framework
      window.location.hash = actionData || '/'
    })
  }
}
