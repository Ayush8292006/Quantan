import React, { useEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { PRODUCTS } from '@/data/products'

const COST_PER_PAGE = 0.62 // B/W cost incl. paper + toner (from FAQ / product data)
const inr = (n, d = 0) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: d, maximumFractionDigits: d })

function Num({ value, format }) {
  const ref = useRef(null)
  const prev = useRef(0)
  useEffect(() => {
    const o = { v: prev.current }
    const t = gsap.to(o, { v: value, duration: 0.8, ease: 'power3.out', onUpdate: () => (ref.current.textContent = format(o.v)) })
    prev.current = value
    return () => t.kill()
  }, [value])
  return <span ref={ref}>{format(value)}</span>
}

export default function EarnCalculator() {
  const [perDay, setPerDay] = useState(300)
  const [price, setPrice] = useState(4)
  const [model, setModel] = useState('pro')
  const p = PRODUCTS.find((x) => x.id === model)

  const revenue = perDay * price * 30
  const profit = perDay * Math.max(price - COST_PER_PAGE, 0) * 30
  const payback = profit > 0 ? p.price / profit : 0

  return (
    <div className="grid gap-px overflow-hidden rounded-[32px] border border-bone/10 bg-bone/10 lg:grid-cols-2">
      <div className="space-y-10 bg-ink-2 p-8 md:p-12">
        <div>
          <div className="eyebrow mb-4">Kiosk model</div>
          <div className="flex flex-wrap gap-2">
            {PRODUCTS.map((m) => (
              <button
                key={m.id}
                onClick={() => setModel(m.id)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${model === m.id ? 'border-bone bg-bone text-ink' : 'border-bone/20 text-bone/70 hover:border-bone/60'}`}
              >
                {m.name.replace('Quantan ', '')}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <div className="mb-4 flex items-baseline justify-between">
            <span className="eyebrow">Pages printed per day</span>
            <span className="display text-4xl">{perDay}</span>
          </div>
          <input className="range" type="range" min="50" max="1500" step="10" value={perDay} onChange={(e) => setPerDay(+e.target.value)} />
        </label>

        <label className="block">
          <div className="mb-4 flex items-baseline justify-between">
            <span className="eyebrow">Price per page</span>
            <span className="display text-4xl">{inr(price, 2)}</span>
          </div>
          <input className="range" type="range" min="2" max="10" step="0.5" value={price} onChange={(e) => setPrice(+e.target.value)} />
        </label>
      </div>

      <div className="flex flex-col justify-between gap-10 bg-ink-3 p-8 md:p-12">
        <div>
          <div className="eyebrow mb-3">Estimated monthly profit</div>
          <div className="display text-[clamp(56px,7vw,112px)] leading-none text-aqua">
            <Num value={profit} format={(n) => inr(Math.round(n))} />
          </div>
        </div>
        <dl className="grid grid-cols-2 gap-6 border-t hairline pt-8">
          <div>
            <dt className="eyebrow">Monthly revenue</dt>
            <dd className="display mt-2 text-4xl"><Num value={revenue} format={(n) => inr(Math.round(n))} /></dd>
          </div>
          <div>
            <dt className="eyebrow">Payback</dt>
            <dd className="display mt-2 text-4xl"><Num value={payback} format={(n) => n.toFixed(1) + ' mo'} /></dd>
          </div>
        </dl>
        <p className="text-xs leading-relaxed text-bone/40">
          Illustrative estimate for black &amp; white prints over 30 days, using ₹0.62 running cost per page and {p.name} at {p.priceFormatted}.
          Real earnings depend on footfall and your pricing.
        </p>
      </div>
    </div>
  )
}
