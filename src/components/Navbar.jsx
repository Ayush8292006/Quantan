import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { getLenis } from '@/lib/smoothScroll'
import Logo from './Logo'
import Button from './Button'

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/store', label: 'Kiosks' },
  { to: '/partner', label: 'Partner' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const bar = useRef(null)
  const menu = useRef(null)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  const { pathname } = useLocation()

  // hide on scroll down, show on scroll up
  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate(self) {
        setSolid(self.scroll() > 40)
        if (self.scroll() < 120) return gsap.to(bar.current, { yPercent: 0, duration: 0.5 })
        gsap.to(bar.current, { yPercent: self.direction > 0 ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: true })
      },
    })
    return () => st.kill()
  }, [])

  useEffect(() => setOpen(false), [pathname])

  // mobile menu open/close
  useEffect(() => {
    const items = menu.current.querySelectorAll('[data-m]')
    if (open) {
      getLenis()?.stop()
      document.body.style.overflow = 'hidden'
      gsap.to(menu.current, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power4.inOut' })
      gsap.fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.07, delay: 0.3, ease: 'power4.out' })
    } else {
      getLenis()?.start()
      document.body.style.overflow = ''
      gsap.to(menu.current, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.6, ease: 'power4.inOut' })
    }
  }, [open])

  return (
    <>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-[80] transition-colors duration-500 ${
          solid && !open ? 'bg-ink/75 backdrop-blur-xl border-b border-bone/10' : 'border-b border-transparent'
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between">
          <Link to="/" aria-label="Quantan home" className="relative z-[90]">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-10 md:flex">
            {LINKS.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative text-[15px] transition-colors duration-300 hover:text-bone ${isActive ? 'text-bone' : 'text-bone/60'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    <span className={`absolute -bottom-1.5 left-0 h-px bg-aqua transition-all duration-500 ease-premium ${isActive ? 'w-full' : 'w-0'}`} />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button to="/contact">Book a kiosk</Button>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="relative z-[90] grid h-11 w-11 place-items-center md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            <span className={`absolute h-px w-6 bg-bone transition-transform duration-500 ease-premium ${open ? 'rotate-45' : '-translate-y-1.5'}`} />
            <span className={`absolute h-px w-6 bg-bone transition-transform duration-500 ease-premium ${open ? '-rotate-45' : 'translate-y-1.5'}`} />
          </button>
        </div>
      </header>

      {/* mobile overlay */}
      <div
        ref={menu}
        style={{ clipPath: 'inset(0% 0% 100% 0%)' }}
        className="fixed inset-0 z-[70] flex flex-col justify-between bg-ink-2 px-[var(--gutter)] pb-10 pt-28 md:hidden"
      >
        <nav className="flex flex-col gap-2">
          {LINKS.map((l, i) => (
            <span key={l.to} className="line">
              <Link data-m to={l.to} className="line-inner display flex items-baseline gap-4 text-[56px]">
                <span className="eyebrow">0{i + 1}</span>
                {l.label}
              </Link>
            </span>
          ))}
        </nav>
        <div className="space-y-2 text-bone/60">
          <p className="eyebrow">Talk to us</p>
          <a href="tel:+918805270104" className="block text-xl text-bone">+91 88052 70104</a>
          <a href="mailto:contact@quantan.in" className="block">contact@quantan.in</a>
        </div>
      </div>
    </>
  )
}
