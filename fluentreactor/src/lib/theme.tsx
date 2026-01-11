import React, { createContext, useContext, useMemo, useState } from 'react'
import { FluentProvider, webLightTheme, webDarkTheme } from '@fluentui/react-components'

type ThemeName = 'light' | 'dark' | string

export interface ThemeContextValue {
  currentTheme: ThemeName
  setTheme: (name: ThemeName) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

const BUILT_IN_THEMES: Record<string, any> = {
  light: webLightTheme,
  dark: webDarkTheme,
}

export interface ThemeProviderProps {
  theme?: ThemeName
  customThemes?: Record<string, any>
  children?: React.ReactNode
}

export function ThemeProvider({ theme = 'light', customThemes, children }: ThemeProviderProps) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(theme)

  const allThemes = useMemo(() => ({ ...BUILT_IN_THEMES, ...(customThemes || {}) }), [customThemes])

  const fluentTheme = useMemo(() => {
    const t = allThemes[currentTheme]
    if (!t) {
      console.warn(`Unknown theme "${currentTheme}" – falling back to light`)
      return allThemes.light || webLightTheme
    }
    return t
  }, [allThemes, currentTheme])

  const value: ThemeContextValue = {
    currentTheme,
    setTheme: (name: ThemeName) => setCurrentTheme(name),
    toggleTheme: () => setCurrentTheme((prev) => (prev === 'dark' ? 'light' : 'dark')),
  }

  return (
    <ThemeContext.Provider value={value}>
      <FluentProvider theme={fluentTheme}>{children}</FluentProvider>
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    // Provide safe no-op fallbacks when provider is missing
    console.warn('useTheme() used outside of ThemeProvider – returning safe fallbacks')
    return {
      currentTheme: 'light',
      setTheme: () => {},
      toggleTheme: () => {},
    }
  }
  return ctx
}
