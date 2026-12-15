// Lenis smooth scroll, wired into GSAP's ticker so ScrollTrigger stays in sync.
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenis = null

export function initSmoothScroll() {
  if (lenis) return lenis
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null

  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.4,
  })

  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

function tick(time) {
  lenis?.raf(time * 1000)
}

export function destroySmoothScroll() {
  if (!lenis) return
  gsap.ticker.remove(tick)
  lenis.destroy()
  lenis = null
}

// Use anywhere: scrollToTarget('#contact') or scrollToTarget(0)
export function scrollToTarget(target, opts = {}) {
  if (lenis) lenis.scrollTo(target, { offset: -20, duration: 1.4, ...opts })
  else if (typeof target === 'string') document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  else window.scrollTo({ top: target, behavior: 'smooth' })
}

export const getLenis = () => lenis
