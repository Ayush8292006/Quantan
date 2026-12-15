import React from 'react'
import { Link } from 'react-router-dom'
import Logo from './Logo'
import Button from './Button'
import { getDirectWhatsAppUrl } from '@/services/booking'

const col = 'space-y-3 text-[15px] text-bone/60 [&_a]:transition-colors [&_a:hover]:text-bone'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t hairline bg-ink-2">
      <div className="wrap pt-24 md:pt-32">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow mb-6">Let’s talk</p>
            <h2 className="display text-[clamp(44px,6.5vw,104px)]">
              Put a printer <em className="text-aqua">where people are.</em>
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button to="/contact">Book a kiosk</Button>
              <Button href={getDirectWhatsAppUrl()} target="_blank" rel="noreferrer" variant="ghost">WhatsApp us</Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 md:col-span-5 md:pl-10">
            <div>
              <p className="eyebrow mb-5">Explore</p>
              <ul className={col}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/store">Kiosks</Link></li>
                <li><Link to="/partner">Partner with us</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Reach us</p>
              <ul className={col}>
                <li><a href="tel:+918805270104">+91 88052 70104</a></li>
                <li><a href="mailto:contact@quantan.in">contact@quantan.in</a></li>
                <li><a href={getDirectWhatsAppUrl()} target="_blank" rel="noreferrer">WhatsApp</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-24 flex flex-col justify-between gap-4 border-t hairline py-6 text-[13px] text-bone/45 md:flex-row">
          <span>© {new Date().getFullYear()} Quantan. All rights reserved.</span>
          <span>Scan · Upload · Pay · Print</span>
        </div>
      </div>

      {/* oversized wordmark */}
      <div aria-hidden className="pointer-events-none select-none px-2 pb-2 text-center">
        <span className="display block text-[26vw] leading-[0.8] text-bone/[0.04]">Quantan</span>
      </div>
    </footer>
  )
}
