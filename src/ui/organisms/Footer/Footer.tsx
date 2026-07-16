/**
 * Footer — ORGANISM.
 *
 * Closing block: hosting presidents (gestión 2026) + group identity.
 */

import { FESTIVAL } from '@/data'
import { GrecaDivider } from '@/ui/atoms/GrecaDivider'

export function Footer() {
  const { directiva, groupName, year, patronSaint } = FESTIVAL
  const { president, presidenta } = directiva.current
  const hosts = presidenta ? `${president} y ${presidenta}` : president

  return (
    <footer className="border-t border-line bg-surface px-6 py-16 text-center">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
          Presidentes {year}
        </p>
        <p className="max-w-xl font-display text-2xl text-content">{hosts}</p>

        <GrecaDivider className="w-32 text-gold-400/70" />

        <p className="font-display text-lg text-content">{groupName}</p>

        <p className="text-xs text-muted">
          © {year} · En honor a {patronSaint} · Jayllihuaya, Puno, Perú
        </p>
      </div>
    </footer>
  )
}
