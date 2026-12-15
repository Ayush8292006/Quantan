import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'
import Lines from '@/components/Lines'
import Button from '@/components/Button'
import { getDirectWhatsAppUrl } from '@/services/booking'

export default function FinalCta() {
  const ref = useRef(null)
  useGsap(() => {
    gsap.fromTo('[data-cta-img]', { yPercent: 18, scale: 0.92 }, {
      yPercent: -6, scale: 1.05, ease: 'none',
      scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
    })
  }, ref)

  return (
    <section ref={ref} className="relative overflow-hidden border-t hairline">
      <div className="wrap relative z-10 grid items-center gap-10 py-28 md:py-44 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="eyebrow mb-8">Ready when you are</p>
          <Lines as="h2" className="display text-[clamp(52px,8.5vw,136px)]">
            {['Bring Quantan', <em key="a" className="text-aqua">to your space.</em>]}
          </Lines>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button to="/contact">Book a kiosk</Button>
            <Button href={getDirectWhatsAppUrl()} target="_blank" rel="noreferrer" variant="ghost">Chat on WhatsApp</Button>
          </div>
        </div>
        <div className="hidden lg:col-span-4 lg:block">
          <img data-cta-img src="/assets/images/kiosk-ultra.webp" alt="" width="819" height="1024" loading="lazy" className="mx-auto w-[300px] drop-shadow-[0_50px_60px_rgba(0,0,0,0.6)]" />
        </div>
      </div>
    </section>
  )
}
