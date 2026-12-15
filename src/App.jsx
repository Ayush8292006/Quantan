import React, { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { ScrollTrigger } from '@/lib/gsap'
import { initSmoothScroll, destroySmoothScroll, scrollToTarget } from '@/lib/smoothScroll'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFab from '@/components/WhatsAppFab'
import HomePage from '@/pages/HomePage'
import StorePage from '@/pages/StorePage'
import PartnerPage from '@/pages/PartnerPage'
import ContactPage from '@/pages/ContactPage'

export default function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    initSmoothScroll()
    return () => destroySmoothScroll()
  }, [])

  // route change: go to #hash or back to top, then recalc scroll positions
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => scrollToTarget(hash), 150)
      return () => clearTimeout(t)
    }
    scrollToTarget(0, { immediate: true })
    const t = setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => clearTimeout(t)
  }, [pathname, hash])

  return (
    <div className="grain relative min-h-screen bg-ink text-bone">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/partner" element={<PartnerPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
      <WhatsAppFab />
    </div>
  )
}
