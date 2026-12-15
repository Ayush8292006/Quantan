import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'

// Counts up when scrolled into view. Indian digit grouping (1,00,000).
export default function Counter({ value, prefix = '', suffix = '', decimals = 0, className = '' }) {
  const ref = useRef(null)
  const fmt = (n) =>
    prefix + n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix

  useGsap(() => {
    const o = { v: 0 }
    ref.current.textContent = fmt(0)
    gsap.to(o, {
      v: value,
      duration: 2.2,
      ease: 'power3.out',
      onUpdate: () => (ref.current.textContent = fmt(o.v)),
      scrollTrigger: { trigger: ref.current, start: 'top 100%', once: true },
    })
  }, ref, [value])

  return <span ref={ref} className={className}>{fmt(value)}</span>
}
