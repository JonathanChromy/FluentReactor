import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

interface NavigationContextValue {
  path: string
  setPath: (next: string) => void
  navigate: (next: string) => void
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined)

/**
 * Hook to access navigation context (path + setter).
 * Provides a safe fallback when provider is missing.
 */
export function useNavigation(): NavigationContextValue {
  const ctx = useContext(NavigationContext)
  if (ctx) {
    return ctx
  }

  return {
    path: '/',
    setPath: (next: string) => {
      console.warn('NavigationProvider not found; ignoring setPath to', next)
    },
    navigate: (next: string) => {
      console.warn('NavigationProvider not found; ignoring navigate to', next)
    },
  }
}

/**
 * Provider component backing navigation context for widgets.
 */
export function NavigationProvider({ defaultPath = '/', children }: { defaultPath?: string; children?: ReactNode }) {
  const [path, setPath] = useState(defaultPath)

  useEffect(() => {
    setPath(defaultPath)
  }, [defaultPath])

  const value = useMemo(() => ({ path, setPath, navigate: setPath }), [path, setPath])

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

export { NavigationContext }