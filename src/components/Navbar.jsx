import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MapPin, Sparkles, MessageSquare, Volume2, VolumeX } from 'lucide-react';
import QuantanLogo from './QuantanLogo';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide on scroll down, show on scroll up smoothly
      if (currentScrollY > 150) {
        if (currentScrollY > lastScrollY && !mobileMenuOpen) {
          setIsVisible(false);
        } else {
          setIsVisible(true);
        }
      } else {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'How It Works', path: '/#how-it-works' },
    { name: 'Features', path: '/#why-quantan' },
    { name: 'Compare', path: '/#compare' },
    { name: 'Find Kiosk', path: '/#locations' },
    { name: 'Partner & ROI', path: '/partner' },
    { name: 'Quantan Store', path: '/store', isBadge: 'NEW' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isVisible ? 'translate-y-0' : '-translate-y-full'
        } ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-xl border-b border-black/10 py-2.5 shadow-[0_4px_25px_-5px_rgba(0,0,0,0.07)]'
            : 'bg-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <Link to="/" className="group flex items-center shrink-0">
            <QuantanLogo size="default" />
          </Link>

          {/* Desktop Nav Links — Responsive spacing and nowrap */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 bg-black/[0.03] border border-black/5 rounded-full px-2 py-1 xl:px-2.5 xl:py-1.5 shrink-0">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative text-[11px] xl:text-xs font-semibold px-2 xl:px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-ink bg-white shadow-sm'
                      : 'text-zinc-600 hover:text-ink hover:bg-white/70'
                  }`}
                >
                  <span className="flex items-center gap-1 xl:gap-1.5">
                    <span>{link.name}</span>
                    {link.isBadge && (
                      <span className="text-[8px] xl:text-[9px] font-black uppercase px-1.5 py-0.5 rounded-full bg-gradient-to-r from-q-orange to-q-pink text-white shadow-sm">
                        {link.isBadge}
                      </span>
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-3 shrink-0">
            <Link
              to="/#locations"
              className="hidden xl:inline-flex items-center gap-1.5 text-xs font-bold text-zinc-700 hover:text-ink px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap"
            >
              <MapPin className="w-3.5 h-3.5 text-q-blue shrink-0" />
              <span>Locate ATM</span>
            </Link>

            <Link
              to="/store"
              className="relative group overflow-hidden rounded-full p-[1.5px] transition-transform duration-200 active:scale-95 shrink-0"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-q-orange via-q-pink to-q-purple rounded-full animate-pulse-subtle" />
              <span className="relative flex items-center gap-1.5 px-3.5 xl:px-4 py-2 rounded-full bg-ink text-white text-xs font-black tracking-tight group-hover:bg-opacity-90 transition-all whitespace-nowrap">
                <span>Own a Kiosk</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
              </span>
            </Link>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
            className="lg:hidden p-2 rounded-2xl text-ink bg-black/5 hover:bg-black/10 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Shimmering Bottom Gradient Border when scrolled */}
        {isScrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-q-orange via-q-pink to-q-purple opacity-40 pointer-events-none" />
        )}
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-white/98 backdrop-blur-2xl lg:hidden flex flex-col pt-24 pb-8 px-5 overflow-y-auto"
          >
            <div className="flex flex-col gap-2.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 px-3">
                Navigation
              </span>

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between py-3 px-4 rounded-2xl text-base font-bold text-ink bg-mist hover:bg-q-pink/10 hover:text-q-magenta transition-all"
                >
                  <span>{link.name}</span>
                  {link.isBadge ? (
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-full bg-gradient-to-r from-q-orange to-q-pink text-white">
                      {link.isBadge}
                    </span>
                  ) : (
                    <ArrowUpRight className="w-4 h-4 text-zinc-400" />
                  )}
                </Link>
              ))}

              <div className="h-px bg-zinc-200 my-3" />

              <div className="flex flex-col gap-3">
                <Link
                  to="/store"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-q-orange via-q-pink to-q-purple text-white text-base font-bold shadow-lg"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Start Your Kiosk Business</span>
                </Link>

                <a
                  href="https://wa.me/918805270104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-black text-ink text-sm font-bold bg-white"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Chat on WhatsApp (+91 88052 70104)</span>
                </a>
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-zinc-200 text-center text-xs text-zinc-500">
              <p className="font-bold text-ink">Quantan Innovations Pvt. Ltd.</p>
              <p className="mt-0.5 text-zinc-400">India's Smart Self-Service Printing Kiosks</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
