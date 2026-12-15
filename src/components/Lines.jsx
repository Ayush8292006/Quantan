import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'

/**
 * Masked line-by-line text reveal.
 *   <Lines as="h2" className="display text-6xl">{['Print.', 'Anywhere.']}</Lines>
 * immediate = play on mount (hero); otherwise plays when scrolled into view.
 */
export default function Lines({ children, as: Tag = 'h2', className = '', immediate = false, delay = 0 }) {
  const ref = useRef(null)
  const lines = Array.isArray(children) ? children : [children]

  useGsap(() => {
    const inner = ref.current.querySelectorAll('.line-inner')
    gsap.set(inner, { yPercent: 115 })
    gsap.to(inner, {
      yPercent: 0,
      duration: 1.3,
      stagger: 0.11,
      ease: 'power4.out',
      delay,
      ...(immediate
        ? {}
        : { scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true } }),
    })
  }, ref)

  return (
    <Tag ref={ref} className={className}>
      {lines.map((l, i) => (
        <span key={i} className="line">
          <span className="line-inner">{l}</span>
        </span>
      ))}
    </Tag>
  )
}
