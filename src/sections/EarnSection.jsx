import React from 'react'
import Lines from '@/components/Lines'
import Button from '@/components/Button'
import EarnCalculator from '@/components/EarnCalculator'

export default function EarnSection({ cta = true }) {
  return (
    <section className="wrap border-t hairline py-28 md:py-44">
      <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-5">Earn with Quantan</p>
          <Lines as="h2" className="display max-w-3xl text-[clamp(40px,6vw,96px)]">
            {['Turn a corner', <em key="a" className="text-aqua">into income.</em>]}
          </Lines>
        </div>
        {cta && <Button to="/partner" variant="ghost">Become a partner</Button>}
      </div>
      <div data-fade><EarnCalculator /></div>
    </section>
  )
}
