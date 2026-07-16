/**
 * InvitationLetter (Agradecimiento) — ORGANISM.
 *
 * The presidents' thank-you note as an elegant card, with the literal 2026 text
 * from the printed invitation.
 */

import { FESTIVAL } from '@/data'
import { Section } from '@/ui/templates/Section'
import { SectionHeading } from '@/ui/molecules/SectionHeading'
import { CornerFrame } from '@/ui/atoms/CornerFrame'

export function InvitationLetter() {
  const { invitationLetter: letter } = FESTIVAL

  return (
    <Section id="invitacion" alt>
      <div className="flex flex-col items-center gap-12">
        <SectionHeading
          eyebrow="Presidentes 2026"
          title={letter.heading}
          subtitle={letter.subheading}
        />

        <CornerFrame className="w-full max-w-3xl p-8 sm:p-10">
          <div className="flex flex-col gap-5 text-content/90">
            {letter.paragraphs.map((paragraph, i) => (
              <p key={i} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <p className="mt-8 text-right font-display text-lg text-accent">
            {letter.signoff}
          </p>
        </CornerFrame>
      </div>
    </Section>
  )
}
