import React from 'react'
import Lines from '@/components/Lines'
import { TRUST_BADGES } from '@/data/products'

export default function Why() {
  return (
    <section className="wrap border-t hairline py-28 md:py-44">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-5">Why Quantan</p>
            <Lines as="h2" className="display text-[clamp(40px,5.5vw,88px)]">
              {['Less work.', <em key="a" className="text-aqua">More income.</em>]}
            </Lines>
            <p className="mt-8 max-w-sm leading-relaxed text-bone/55">
              Everything is delivered ready to run. You choose the spot, we handle the rest.
            </p>
          </div>
        </div>
        <ul className="lg:col-span-7">
          {TRUST_BADGES.map((b, i) => (
            <li key={b.title} data-fade className="group grid grid-cols-[48px_1fr] gap-4 border-t hairline py-8 transition-colors duration-500 hover:bg-bone/[0.03] md:px-4">
              <span className="eyebrow pt-2 text-aqua">0{i + 1}</span>
              <div className="transition-transform duration-500 ease-premium group-hover:translate-x-2">
                <h3 className="display text-3xl md:text-4xl">{b.title}</h3>
                <p className="mt-2 max-w-md text-[15px] leading-relaxed text-bone/55">{b.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
