import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'

const FEATURES = [
  ['10.1″ touch display', 'A rugged industrial touchscreen shows a fresh QR for every session.'],
  ['Instant UPI, exact amount', 'Dynamic QR per transaction with an audio confirmation. Failed prints refund automatically.'],
  ['Industrial laser engine', 'Up to 40 pages per minute with automatic double-sided printing.'],
  ['800 – 2,500 sheet tray', 'Refill once every week or two. Paper-out alerts go straight to WhatsApp.'],
  ['4G + Wi-Fi, always monitored', 'Cloud telemetry tracks paper, toner and network, so problems are fixed before users see them.'],
  ['Tamper-proof steel body', 'Powder-coated cold-rolled steel. Files are encrypted and shredded within 10 minutes.'],
]

export default function KioskShowcase() {
  const section = useRef(null)

  useGsap(() => {
    const items = gsap.utils.toArray('[data-feat]')
    const setActive = (idx) =>
      items.forEach((el, i) => {
        el.dataset.active = i === idx ? 'true' : 'false'
      })

    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px)', () => {
      setActive(0)
      let last = 0
      gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          pin: true,
          scrub: 0.8,
          start: 'top top',
          end: '+=260%',
          anticipatePin: 1,
          onUpdate: (s) => {
            const idx = Math.min(items.length - 1, Math.floor(s.progress * items.length))
            if (idx !== last) { last = idx; setActive(idx) }
          },
        },
      })
        .fromTo('[data-k-img]', { scale: 0.9, y: 40 }, { scale: 1.06, y: -20, ease: 'none' }, 0)
        .fromTo('[data-k-ring]', { rotate: 0 }, { rotate: 160, ease: 'none' }, 0)
    })
    return () => mm.revert()
  }, section)

  return (
    <section ref={section} className="relative overflow-hidden border-t hairline py-24 lg:flex lg:h-screen lg:items-center lg:py-0">
      <div className="wrap grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className="relative mx-auto grid w-full max-w-[520px] place-items-center">
          <svg data-k-ring viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
            <circle cx="50" cy="50" r="48" fill="none" stroke="rgba(67,181,232,0.4)" strokeWidth="0.2" strokeDasharray="0.8 2" />
            <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(242,238,230,0.1)" strokeWidth="0.2" />
          </svg>
          <img
            data-k-img
            src="/assets/images/kiosk-pro.webp"
            alt="Quantan kiosk, close up"
            width="819" height="1024" loading="lazy"
            className="relative w-[62%] drop-shadow-[0_50px_70px_rgba(0,0,0,0.6)]"
          />
        </div>

        <div>
          <p className="eyebrow mb-5">The machine</p>
          <h2 className="display mb-10 text-[clamp(38px,5vw,76px)]">
            Built like <em className="text-aqua">infrastructure.</em>
          </h2>
          <ul className="divide-y divide-bone/10 border-y border-bone/10">
            {FEATURES.map(([t, d], i) => (
              <li
                key={t}
                data-feat
                data-active="true"
                className="group py-5 opacity-100 transition-all duration-700 ease-premium lg:data-[active=false]:opacity-30 lg:data-[active=true]:pl-4"
              >
                <div className="flex items-baseline gap-5">
                  <span className="eyebrow w-6 text-aqua">0{i + 1}</span>
                  <span className="text-xl md:text-2xl">{t}</span>
                </div>
                <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-premium lg:group-data-[active=false]:grid-rows-[0fr]">
                  <p className="overflow-hidden pl-11 pt-2 text-[15px] leading-relaxed text-bone/55">{d}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
