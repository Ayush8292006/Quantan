import React, { useRef } from 'react'
import { useFadeIns, usePageTitle } from '@/hooks/useGsap'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/Button'
import Faq from '@/components/Faq'
import Lines from '@/components/Lines'
import FinalCta from '@/sections/FinalCta'
import { PRODUCTS } from '@/data/products'
import { STORE_FAQS } from '@/data/faqs'
import { generateWhatsAppLink } from '@/services/booking'

const SPECS = [
  ['Print engine', 'printEngine'],
  ['Speed', 'speedPpm'],
  ['Paper capacity', 'paperCapacity'],
  ['Colour', 'colorCapability'],
  ['Display', 'touchScreen'],
  ['Connectivity', 'connectivity'],
  ['Warranty', 'warranty'],
]

export default function StorePage() {
  const ref = useRef(null)
  usePageTitle('Kiosks — Quantan Spark, Pro & Ultra')
  useFadeIns(ref)

  return (
    <main ref={ref}>
      <PageHeader eyebrow="The kiosks" title={['Pick your', <em key="a" className="text-aqua">machine.</em>]}>
        Three models, one platform. Delivered assembled, free across India. Plug in and start earning.
      </PageHeader>

      {/* products */}
      <section className="wrap space-y-6 pb-28 md:space-y-8 md:pb-40">
        {PRODUCTS.map((p, i) => (
          <article key={p.id} data-fade className="grid overflow-hidden rounded-[36px] border border-bone/10 bg-ink-2 lg:grid-cols-12">
            <div className={`relative grid min-h-[420px] place-items-center bg-ink lg:col-span-5 ${i % 2 ? 'lg:order-2' : ''}`}>
              <div className="absolute inset-[15%] rounded-full bg-[radial-gradient(closest-side,rgba(67,181,232,0.16),transparent_70%)]" />
              <img src={p.image} alt={p.name} width="819" height="1024" loading="lazy" className="relative w-[58%] max-w-[300px] drop-shadow-[0_40px_50px_rgba(0,0,0,0.6)]" />
              {p.isPopular && <span className="absolute left-6 top-6 rounded-full bg-aqua px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-ink">Most popular</span>}
            </div>

            <div className="p-8 md:p-12 lg:col-span-7">
              <p className="eyebrow mb-4">{p.badge}</p>
              <h2 className="display text-5xl md:text-7xl">{p.name}</h2>
              <p className="mt-4 max-w-xl text-lg text-bone/60">{p.tagline}</p>

              <div className="mt-8 flex flex-wrap items-end gap-x-8 gap-y-3 border-y hairline py-6">
                <div>
                  <div className="eyebrow">Price</div>
                  <div className="display text-5xl">{p.priceFormatted}</div>
                </div>
                <div className="pb-1 text-bone/50 line-through">{p.originalPrice}</div>
                <div className="pb-1 text-aqua">EMI from {p.emiStartsAt}</div>
              </div>

              <dl className="mt-8 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {SPECS.map(([k, key]) => (
                  <div key={k} className="border-b hairline pb-3">
                    <dt className="eyebrow">{k}</dt>
                    <dd className="mt-1 text-[15px] text-bone/85">{p[key]}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={generateWhatsAppLink({ modelName: p.name })} target="_blank" rel="noreferrer">Book on WhatsApp</Button>
                <Button to={`/contact?model=${p.id}`} variant="ghost">Enquire</Button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {/* comparison */}
      <section className="wrap border-t hairline py-24 md:py-36">
        <Lines as="h2" className="display mb-14 text-[clamp(36px,5vw,80px)]">{['Side by', <em key="a" className="text-aqua">side.</em>]}</Lines>
        <div className="overflow-x-auto" data-lenis-prevent>
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="eyebrow">
                <th className="pb-5 font-normal" />
                {PRODUCTS.map((p) => <th key={p.id} className="pb-5 font-normal text-bone">{p.name}</th>)}
              </tr>
            </thead>
            <tbody>
              {[...SPECS, ['B/W cost per page', 'printCostBw'], ['Est. payback', 'estPaybackMonths']].map(([k, key]) => (
                <tr key={k} className="border-t hairline align-top">
                  <td className="w-1/5 py-5 pr-4 text-bone/50">{k}</td>
                  {PRODUCTS.map((p) => <td key={p.id} className="py-5 pr-6 text-[15px] text-bone/85">{p[key]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="wrap border-t hairline py-24 md:py-36">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow mb-5">Buying</p>
            <Lines as="h2" className="display text-[clamp(36px,4.5vw,72px)]">{['Before you', <em key="a" className="text-aqua">order.</em>]}</Lines>
          </div>
          <div className="lg:col-span-8"><Faq items={STORE_FAQS} /></div>
        </div>
      </section>

      <FinalCta />
    </main>
  )
}
