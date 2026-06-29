import { useContext } from 'react'
import { ThemeContext } from './context'

/** Access the current theme and toggles. Must be used inside <ThemeProvider>. */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return ctx
}
