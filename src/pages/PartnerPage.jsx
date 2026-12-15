import React, { useRef } from 'react'
import { useFadeIns, usePageTitle } from '@/hooks/useGsap'
import PageHeader from '@/components/PageHeader'
import Lines from '@/components/Lines'
import EarnSection from '@/sections/EarnSection'
import Why from '@/sections/Why'
import FinalCta from '@/sections/FinalCta'
import { USE_CASES } from '@/data/kiosks'

const STEPS = [
  ['Book', 'Choose a model and tell us where it will live. We confirm pricing and delivery.'],
  ['Deliver', 'Free doorstep delivery across India. It arrives fully assembled in a shockproof crate.'],
  ['Plug in', 'Place it, plug it into a 230V socket, switch on. The 4G SIM connects by itself.'],
  ['Earn', 'Set your own price per page. Payments settle to your bank account every morning.'],
]

export default function PartnerPage() {
  const ref = useRef(null)
  usePageTitle('Partner with Quantan — Earn from a print kiosk')
  useFadeIns(ref)

  return (
    <main ref={ref}>
      <PageHeader eyebrow="Partner with us" title={['Own the', <em key="a" className="text-aqua">print point.</em>]}>
        Keep 100% of your print revenue. No staff, no cash handling, no queue. Just a kiosk that works while you sleep.
      </PageHeader>

      <section className="wrap border-t hairline py-24 md:py-36">
        <p className="eyebrow mb-12">Four steps</p>
        <ol className="grid gap-px overflow-hidden rounded-[28px] border border-bone/10 bg-bone/10 md:grid-cols-4">
          {STEPS.map(([t, d], i) => (
            <li key={t} data-fade className="bg-ink-2 p-8 md:min-h-[320px] md:p-10">
              <div className="display text-6xl text-aqua">0{i + 1}</div>
              <h3 className="display mt-14 text-4xl">{t}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-bone/55">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <EarnSection cta={false} />

      <section className="wrap border-t hairline py-24 md:py-36">
        <Lines as="h2" className="display mb-14 text-[clamp(36px,5vw,80px)]">{['Where partners', <em key="a" className="text-aqua">place kiosks.</em>]}</Lines>
        <div className="grid gap-px overflow-hidden rounded-[28px] border border-bone/10 bg-bone/10 md:grid-cols-2 lg:grid-cols-3">
          {USE_CASES.map((c) => (
            <div key={c.title} data-fade className="bg-ink-2 p-8 transition-colors duration-500 hover:bg-ink-3 md:p-10">
              <span className="eyebrow text-aqua">{c.tag}</span>
              <h3 className="display mt-6 text-3xl leading-[1.1]">{c.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-bone/55">{c.description}</p>
            </div>
          ))}
        </div>
      </section>

      <Why />
      <FinalCta />
    </main>
  )
}
