/**
 * Footer — ORGANISM.
 *
 * Anniversary milestone, group identity and printing credits.
 */

import { FESTIVAL } from '@/data'
import { GrecaDivider } from '@/ui/atoms/GrecaDivider'

export function Footer() {
  const { anniversary, credits, groupName, year } = FESTIVAL

  return (
    <footer className="border-t border-line bg-surface px-6 py-16 text-center">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6">
        <p className="text-xs font-semibold tracking-[0.3em] text-accent uppercase">
          {anniversary.label} · Gestión {anniversary.managementNumber}
        </p>
        <p className="max-w-xl font-display text-2xl text-content">
          «{anniversary.slogan}»
        </p>

        <GrecaDivider className="w-32 text-gold-400/70" />

        <p className="font-display text-lg text-content">{groupName}</p>

        <div className="text-sm text-muted">
          <p>
            Diseño e impresión: {credits.printer} · {credits.phone}
          </p>
          <p>{credits.address}</p>
        </div>

        <p className="text-xs text-muted">
          © {year} · En honor al Apóstol Santiago · Puno, Perú
        </p>
      </div>
    </footer>
  )
}
