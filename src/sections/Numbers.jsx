import React from 'react'
import Counter from '@/components/Counter'
import { STATS } from '@/data/stats'

export default function Numbers() {
  const items = STATS.metrics.slice(0, 4)
  return (
    <section className="bg-bone text-ink">
      <div className="wrap py-28 md:py-44">
        <p className="eyebrow mb-5 !text-ink/50">By the numbers</p>
        <h2 className="display mb-20 max-w-3xl text-[clamp(40px,6vw,96px)]">
          Quietly <em>reliable.</em>
        </h2>
        <div className="grid border-t border-ink/15 md:grid-cols-2">
          {items.map((m, i) => (
            <div key={m.id} data-fade className={`border-b border-ink/15 py-12 md:py-16 ${i % 2 === 0 ? 'md:border-r md:pr-12' : 'md:pl-12'}`}>
              <div className="display text-[clamp(64px,9vw,148px)] leading-none">
                <Counter value={m.value} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals || 0} />
              </div>
              <div className="mt-5 text-xl">{m.label}</div>
              <div className="mt-1 max-w-sm text-[15px] text-ink/55">{m.subtext}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
