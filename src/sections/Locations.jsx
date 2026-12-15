import React, { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import Lines from '@/components/Lines'
import { KIOSK_CITIES, KIOSK_LOCATIONS } from '@/data/kiosks'

export default function Locations() {
  const [city, setCity] = useState('all')
  const list = useRef(null)
  const rows = KIOSK_LOCATIONS.filter((k) => city === 'all' || k.city === city)
  const cities = KIOSK_CITIES.filter((c) => c.id === 'all' || KIOSK_LOCATIONS.some((k) => k.city === c.id))

  useLayoutEffect(() => {
    gsap.fromTo(list.current.children, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.04, ease: 'power3.out' })
  }, [city])

  return (
    <section className="wrap border-t hairline py-28 md:py-44">
      <div className="mb-14 flex flex-col justify-between gap-10 md:flex-row md:items-end">
        <div>
          <p className="eyebrow mb-5">Find a kiosk</p>
          <Lines as="h2" className="display text-[clamp(40px,6vw,96px)]">
            {['Near you,', <em key="a" className="text-aqua">right now.</em>]}
          </Lines>
        </div>
        <div className="flex flex-wrap gap-2">
          {cities.map((c) => (
            <button
              key={c.id}
              onClick={() => setCity(c.id)}
              className={`rounded-full border px-4 py-2 text-sm transition-colors duration-300 ${
                city === c.id ? 'border-bone bg-bone text-ink' : 'border-bone/20 text-bone/70 hover:border-bone/60'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      <ul ref={list} className="border-t hairline">
        {rows.map((k, i) => (
          <li key={k.id}>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${k.mapsQuery}`}
              target="_blank"
              rel="noreferrer"
              className="group grid grid-cols-[32px_1fr_auto] items-center gap-4 border-b hairline py-6 transition-colors duration-500 hover:bg-bone/[0.03] md:grid-cols-[48px_1.6fr_1fr_1fr_auto] md:px-4"
            >
              <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
              <div className="transition-transform duration-500 ease-premium group-hover:translate-x-2">
                <div className="text-xl md:text-2xl">{k.name}</div>
                <div className="mt-1 text-sm text-bone/50">{k.area}</div>
              </div>
              <div className="hidden text-bone/60 md:block">{k.cityName} · {k.type}</div>
              <div className="hidden items-center gap-2 text-sm text-bone/60 md:flex">
                <span className={`h-1.5 w-1.5 rounded-full ${k.is24x7 ? 'bg-aqua' : 'bg-bone/40'}`} />
                {k.status}
              </div>
              <span className="grid h-10 w-10 place-items-center rounded-full border border-bone/20 transition-all duration-500 ease-premium group-hover:rotate-45 group-hover:border-aqua group-hover:bg-aqua group-hover:text-ink">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 12L12 2M12 2H4.5M12 2V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
