import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'
import Lines from '@/components/Lines'
import { USE_CASES } from '@/data/kiosks'

function Card({ c, n }) {
  return (
    <article className="flex h-[300px] w-[min(82vw,420px)] shrink-0 flex-col justify-between rounded-[28px] border border-bone/10 bg-ink-2 p-7 transition-colors duration-500 hover:border-aqua/40">
      <div className="flex items-center justify-between">
        <span className="eyebrow">0{n}</span>
        <span className="rounded-full border border-bone/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-bone/60">{c.tag}</span>
      </div>
      <div>
        <h3 className="display text-[34px] leading-[1.05]">{c.title}</h3>
        <p className="mt-3 text-[14px] leading-relaxed text-bone/55">{c.subtitle}</p>
      </div>
    </article>
  )
}

// Two rows that scroll in opposite directions as you scroll the page (left / right)
export default function UseCases() {
  const ref = useRef(null)
  const a = USE_CASES.slice(0, 3)
  const b = USE_CASES.slice(3)
  const row = (list, off) => [...list, ...list, ...list].map((c, i) => <Card key={i} c={c} n={((i + off) % 6) + 1} />)

  useGsap(() => {
    const st = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
    gsap.fromTo('[data-row-a]', { xPercent: 0 }, { xPercent: -28, ease: 'none', scrollTrigger: st })
    gsap.fromTo('[data-row-b]', { xPercent: -28 }, { xPercent: 0, ease: 'none', scrollTrigger: st })
  }, ref)

  return (
    <section ref={ref} className="overflow-hidden border-t hairline py-28 md:py-44">
      <div className="wrap mb-16 md:mb-24">
        <p className="eyebrow mb-5">Where it works</p>
        <Lines as="h2" className="display max-w-4xl text-[clamp(40px,6vw,96px)]">
          {['Built for places where', <em key="e" className="text-aqua">printing happens.</em>]}
        </Lines>
      </div>
      <div className="space-y-5">
        <div data-row-a className="flex w-max gap-5 pl-5">{row(a, 0)}</div>
        <div data-row-b className="flex w-max gap-5 pl-5">{row(b, 3)}</div>
      </div>
    </section>
  )
}
