/**
 * ThemeProvider — PROVIDER (UI infrastructure, no domain data).
 *
 * Holds the current theme (light/dark), syncs it to the <html data-theme> attr
 * and to localStorage, and exposes a toggle. Initial value is read from the attr
 * already set before paint by the inline script in index.html (defaults dark),
 * so there is no flash.
 */

import { useCallback, useEffect, useState } from 'react'
import { ThemeContext, type Theme } from './context'

function readInitialTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme')
  return attr === 'light' ? 'light' : 'dark'
}

export interface ThemeProviderProps {
  children: React.ReactNode
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* ignore storage errors (private mode, etc.) */
    }
  }, [theme])

  const setTheme = useCallback((next: Theme) => setThemeState(next), [])
  const toggleTheme = useCallback(
    () => setThemeState((t) => (t === 'dark' ? 'light' : 'dark')),
    [],
  )

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
