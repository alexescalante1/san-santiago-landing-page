/**
 * LandingPage — PAGE.
 *
 * Assembles the full landing in the order recommended by the invitation:
 * hero → prayer → presidents → letter → schedule → blocks → bands → location.
 * Navbar and Footer wrap the main content.
 */

import { Navbar } from '@/ui/organisms/Navbar'
import { Hero } from '@/ui/organisms/Hero'
import { Prayer } from '@/ui/organisms/Prayer'
import { Presidents } from '@/ui/organisms/Presidents'
import { InvitationLetter } from '@/ui/organisms/InvitationLetter'
import { Schedule } from '@/ui/organisms/Schedule'
import { Blocks } from '@/ui/organisms/Blocks'
import { Bands } from '@/ui/organisms/Bands'
import { Location } from '@/ui/organisms/Location'
import { Footer } from '@/ui/organisms/Footer'

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Prayer />
        <Presidents />
        <InvitationLetter />
        <Schedule />
        <Blocks />
        <Bands />
        <Location />
      </main>
      <Footer />
    </>
  )
}
