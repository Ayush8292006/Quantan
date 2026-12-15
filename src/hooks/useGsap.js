import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

// Runs `setup` inside a gsap.context scoped to `scopeRef`, cleans up automatically.
export function useGsap(setup, scopeRef, deps = []) {
  useLayoutEffect(() => {
    const ctx = gsap.context(setup, scopeRef)
    return () => ctx.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

// Any element with data-fade inside the page fades/slides up when scrolled into view.
// Optional: data-fade-delay="0.2"
export function useFadeIns(scopeRef) {
  useGsap(() => {
    ScrollTrigger.batch('[data-fade]', {
      start: 'top 90%',
      once: true,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: 'power3.out', overwrite: true }
        ),
    })
    // hide before they enter (set in same frame, no flash)
    gsap.set('[data-fade]', { opacity: 0, y: 40 })
  }, scopeRef)
}

export function usePageTitle(title) {
  useLayoutEffect(() => {
    document.title = title
  }, [title])
}
