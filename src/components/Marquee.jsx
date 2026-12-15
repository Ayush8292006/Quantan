import React, { useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'

/**
 * Infinite marquee that reacts to scroll:
 * scrolling down -> moves one way (faster with speed), scrolling up -> reverses.
 * reverse = start in the opposite direction.
 */
export default function Marquee({ items, reverse = false, className = '', separator = '—' }) {
  const wrap = useRef(null)
  const track = useRef(null)

  useGsap(() => {
    const base = reverse ? -1 : 1
    const tween = gsap.fromTo(
      track.current,
      { xPercent: reverse ? -50 : 0 },
      { xPercent: reverse ? 0 : -50, duration: 38, ease: 'none', repeat: -1 }
    )
    tween.timeScale(base)

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: 0,
      end: 'max',
      onUpdate(self) {
        const dir = (self.direction > 0 ? 1 : -1) * base
        const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 260, 7)
        gsap.to(tween, {
          timeScale: dir * boost,
          duration: 0.25,
          overwrite: true,
          onComplete: () => gsap.to(tween, { timeScale: dir, duration: 1.4, ease: 'power2.out' }),
        })
      },
    })
  }, wrap)

  const group = (k) => (
    <div key={k} className="flex shrink-0 items-center" aria-hidden={k > 0}>
      {items.map((t, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span className="px-[0.5em]">{t}</span>
          <span className="text-aqua px-[0.5em]">{separator}</span>
        </span>
      ))}
    </div>
  )

  return (
    <div ref={wrap} className={`overflow-hidden ${className}`}>
      <div ref={track} className="flex w-max will-change-transform">
        {group(0)}
        {group(1)}
      </div>
    </div>
  )
}
