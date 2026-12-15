import React, { useRef } from 'react'
import { useFadeIns, usePageTitle } from '@/hooks/useGsap'
import Marquee from '@/components/Marquee'
import Hero from '@/sections/Hero'
import Manifesto from '@/sections/Manifesto'
import HowItWorks from '@/sections/HowItWorks'
import KioskShowcase from '@/sections/KioskShowcase'
import UseCases from '@/sections/UseCases'
import Why from '@/sections/Why'
import Compare from '@/sections/Compare'
import Numbers from '@/sections/Numbers'
import Locations from '@/sections/Locations'
import Testimonials from '@/sections/Testimonials'
import EarnSection from '@/sections/EarnSection'
import FaqSection from '@/sections/FaqSection'
import FinalCta from '@/sections/FinalCta'

export default function HomePage() {
  const ref = useRef(null)
  usePageTitle("Quantan — India's Print ATM | Self-Service Printing Kiosks")
  useFadeIns(ref)

  return (
    <main ref={ref}>
      <Hero />
      <div className="border-y hairline py-6 md:py-8">
        <Marquee items={['Scan', 'Upload', 'Pay', 'Print']} className="display text-[clamp(48px,8vw,128px)] leading-none" />
      </div>
      <Manifesto />
      <HowItWorks />
      <KioskShowcase />
      <UseCases />
      <Why />
      <Compare />
      <Numbers />
      <Locations />
      <Testimonials />
      <EarnSection />
      <FaqSection />
      <FinalCta />
    </main>
  )
}
