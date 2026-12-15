import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'
import Lines from '@/components/Lines'
import Button from '@/components/Button'
import Counter from '@/components/Counter'
import { STATS } from '@/data/stats'

export default function Hero() {
  const ref = useRef(null)

  useGsap(() => {
    // intro
    gsap.from('[data-hero-img]', { y: 140, opacity: 0, scale: 0.94, duration: 2, delay: 0.35, ease: 'power4.out' })
    gsap.from('[data-hero-in]', { y: 28, opacity: 0, duration: 1.2, stagger: 0.1, delay: 1, ease: 'power3.out' })
    gsap.from('[data-hero-ring]', { scale: 0.7, opacity: 0, duration: 2.2, delay: 0.2, ease: 'power3.out' })

    // scroll: kiosk drifts up & grows, text eases away
    const st = { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true }
    gsap.to('[data-hero-par]', { yPercent: -10, scale: 1.12, ease: 'none', scrollTrigger: st })
    gsap.to('[data-hero-text]', { y: -90, opacity: 0.15, ease: 'none', scrollTrigger: st })
    gsap.to('[data-hero-ring]', { rotate: 90, ease: 'none', scrollTrigger: st })
  }, ref)

  const stats = [STATS.kiosksLive, STATS.cities, STATS.pagesPrinted]

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* faint concentric ring behind kiosk */}
      <div className="pointer-events-none absolute right-[-12%] top-1/2 aspect-square w-[min(90vw,900px)] -translate-y-1/2 md:right-[2%]">
        <svg data-hero-ring viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="49" fill="none" stroke="rgba(242,238,230,0.10)" strokeWidth="0.15" />
          <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(67,181,232,0.35)" strokeWidth="0.15" strokeDasharray="0.6 1.8" />
          <circle cx="50" cy="50" r="27" fill="none" stroke="rgba(242,238,230,0.08)" strokeWidth="0.15" />
        </svg>
        <div className="absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgba(67,181,232,0.20),transparent_70%)]" />
      </div>

      <div className="wrap relative grid min-h-[100svh] grid-cols-1 items-center gap-6 pb-28 pt-28 lg:grid-cols-12">
        <div data-hero-text className="relative z-10 lg:col-span-7">
          <p data-hero-in className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-aqua" /> India’s Print ATM
          </p>
          <Lines as="h1" immediate delay={0.25} className="display text-[clamp(56px,min(10vw,14vh),168px)]">
            {['Print.', <em key="a" className="text-aqua">Anywhere.</em>, 'Anytime.']}
          </Lines>
          <p data-hero-in className="mt-8 max-w-lg text-lg leading-relaxed text-bone/60">
            Self-service printing kiosks for campuses, offices and print shops. Scan a QR, upload from your phone, pay by UPI,
            collect your pages in under a minute.
          </p>
          <div data-hero-in className="mt-8 flex flex-wrap gap-3">
            <Button to="/contact">Book a kiosk</Button>
            <Button to="/store" variant="ghost">Explore models</Button>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div data-hero-par className="relative mx-auto w-[min(62vw,380px)] lg:w-full lg:max-w-[500px]">
            <img
              data-hero-img
              src="/assets/images/kiosk-pro.webp"
              alt="Quantan Pro self-service printing kiosk"
              width="819"
              height="1024"
              className="w-full drop-shadow-[0_60px_80px_rgba(0,0,0,0.65)]"
            />
          </div>
        </div>
      </div>

      {/* stats strip */}
      <div className="absolute inset-x-0 bottom-0 border-t hairline bg-ink/60 backdrop-blur-sm">
        <div className="wrap grid grid-cols-3 divide-x divide-bone/10">
          {stats.map((s, i) => (
            <div key={i} className={`py-5 md:py-7 ${i ? 'pl-5 md:pl-10' : ''}`}>
              <div className="display text-[clamp(28px,4vw,56px)] leading-none">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="eyebrow mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
