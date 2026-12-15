import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'

const TEXT =
  'Every campus, office and street corner has the same problem: a queue for a single page. Quantan puts a private, always-on print station exactly where the need is. No counter. No waiting. No one watching your files.'
const HIGHLIGHT = ['private,', 'always-on', 'Quantan']

export default function Manifesto() {
  const ref = useRef(null)
  const words = TEXT.split(' ')

  useGsap(() => {
    gsap.fromTo(
      '[data-w]',
      { opacity: 0.14 },
      {
        opacity: 1,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top 72%', end: 'bottom 62%', scrub: 0.6 },
      }
    )
  }, ref)

  return (
    <section ref={ref} className="wrap py-32 md:py-56">
      <p className="eyebrow mb-10">The idea</p>
      <p className="display max-w-6xl text-[clamp(34px,5.6vw,88px)] leading-[1.02]">
        {words.map((w, i) => (
          <span key={i} data-w className={`inline-block pr-[0.25em] ${HIGHLIGHT.includes(w) ? 'italic text-aqua' : ''}`}>
            {w}
          </span>
        ))}
      </p>
    </section>
  )
}
