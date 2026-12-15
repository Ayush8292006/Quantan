// Single place where GSAP + plugins are registered.
// Always import from here:  import { gsap, ScrollTrigger } from '@/lib/gsap'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Sensible defaults for a calm, premium feel
gsap.defaults({ ease: 'power3.out', duration: 1 })

export { gsap, ScrollTrigger }
