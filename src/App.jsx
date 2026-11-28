import React, { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IntroLoader from './components/IntroLoader';
import CustomCursor from './components/CustomCursor';
import MobileQuickBar from './components/MobileQuickBar';
import HomePage from './pages/HomePage';
import StorePage from './pages/StorePage';
import PartnerPage from './pages/PartnerPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  const [loaderComplete, setLoaderComplete] = useState(false);
  const location = useLocation();

  // Lenis Smooth Scrolling Setup
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    let animationFrameId;

    function raf(time) {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    }

    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, []);

  // Scroll to hash target on navigation
  useEffect(() => {
    if (location.hash) {
      const elem = document.querySelector(location.hash);
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <div className="relative min-h-screen bg-white text-ink flex flex-col selection:bg-q-pink/20 selection:text-q-magenta">
      {/* 1. Intro Animation Loader (draws Q ring <= 1.5s) */}
      {!loaderComplete && <IntroLoader onComplete={() => setLoaderComplete(true)} />}

      {/* 2. Desktop Custom Cursor (Transparent SVG Gradient Ring) */}
      <CustomCursor />

      {/* 3. Sticky Glass Navbar */}
      <Navbar />

      {/* 4. Routed Pages */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/partner" element={<PartnerPage />} />
          <Route path="/contact" element={<ContactPage />} />
          {/* Fallback route */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </div>

      {/* 5. Mobile Floating Dock Action Bar */}
      <MobileQuickBar />

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
