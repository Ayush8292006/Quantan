import React, { useRef, useState } from 'react'
import { gsap } from '@/lib/gsap'
import { TESTIMONIALS, TRUSTED_CAMPUSES } from '@/data/testimonials'
import Marquee from '@/components/Marquee'

export default function Testimonials() {
  const [i, setI] = useState(0)
  const box = useRef(null)
  const t = TESTIMONIALS[i]

  const go = (n) => {
    const next = (n + TESTIMONIALS.length) % TESTIMONIALS.length
    gsap.to(box.current, {
      opacity: 0, y: 20, duration: 0.35,
      onComplete: () => {
        setI(next)
        gsap.to(box.current, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' })
      },
    })
  }

  return (
    <section className="border-t hairline py-28 md:py-44">
      <div className="wrap">
        <p className="eyebrow mb-10">Partners say</p>
        <div ref={box} className="min-h-[360px]">
          <blockquote className="display max-w-5xl text-[clamp(30px,4.6vw,72px)] leading-[1.08]">
            “{t.quote}”
          </blockquote>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="text-lg">{t.name}</span>
            <span className="text-bone/50">{t.role} · {t.location}</span>
          </div>
          {t.earningsHighlight && <p className="mt-3 text-aqua">{t.earningsHighlight}</p>}
        </div>

        <div className="mt-10 flex items-center gap-3">
          {['Previous', 'Next'].map((l, k) => (
            <button
              key={l}
              onClick={() => go(i + (k ? 1 : -1))}
              aria-label={`${l} testimonial`}
              className="grid h-12 w-12 place-items-center rounded-full border border-bone/25 transition-colors hover:border-aqua hover:bg-aqua hover:text-ink"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className={k ? '' : 'rotate-180'}>
                <path d="M2 8h12m0 0L9 3m5 5l-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
          <span className="eyebrow ml-3">{i + 1} / {TESTIMONIALS.length}</span>
        </div>
      </div>

      <div className="mt-24 border-y hairline py-6">
        <Marquee reverse items={TRUSTED_CAMPUSES.map((c) => c.name)} className="display text-[clamp(28px,3.4vw,52px)] text-bone/35" />
      </div>
    </section>
  )
}
