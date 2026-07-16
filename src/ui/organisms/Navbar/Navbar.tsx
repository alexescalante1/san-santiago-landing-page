/**
 * Navbar — ORGANISM (sticky).
 *
 * Anchored navigation across the landing sections + theme toggle. Uses Lenis to
 * smooth-scroll to each section. Domain-light: section labels are UI navigation,
 * not festival data.
 */

import { useLenis } from 'lenis/react'
import { useTheme } from '@/ui/providers/ThemeProvider'
import { ThemeToggle } from '@/ui/atoms/ThemeToggle'

interface NavItem {
  id: string
  label: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'oracion', label: 'Oración' },
  { id: 'presidentes', label: 'Presidentes' },
  { id: 'invitacion', label: 'Agradecimiento' },
  { id: 'programa', label: 'Programa' },
  { id: 'bloques', label: 'Bloques' },
  { id: 'bandas', label: 'Bandas' },
  { id: 'ubicacion', label: 'Ubicación' },
]

export function Navbar() {
  const lenis = useLenis()
  const { theme, toggleTheme } = useTheme()

  const goTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (lenis) {
      lenis.scrollTo(`#${id}`, { offset: -80 })
    } else if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-surface/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <a
          href="#inicio"
          onClick={goTo('inicio')}
          className="font-display text-sm font-semibold tracking-wide text-content whitespace-nowrap"
        >
          Morenada Central <span className="text-accent">Jayllihuaya</span>
        </a>

        <ul className="hidden items-center gap-5 overflow-x-auto lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={goTo(item.id)}
                className="text-sm text-muted transition-colors hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </nav>
    </header>
  )
}
