import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ArrowUpRight, MessageCircle, Heart } from 'lucide-react';
import QuantanLogo from './QuantanLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#070F22] text-white pt-20 pb-12 overflow-hidden border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-q-pink/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-q-purple/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <QuantanLogo size="lg" isDark={true} />
            <p className="text-zinc-400 text-sm max-w-sm leading-relaxed">
              India's self-service Print ATM. Empowering students, professionals, and shop owners with instant, 100% private, zero-queue cloud printing available 24/7.
            </p>

            <div className="flex items-center gap-2 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Network Active
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-zinc-300 border border-white/10">
                🇮🇳 Made with pride in India
              </span>
            </div>
          </div>

          {/* Column 1: Products */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Hardware
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/store" className="hover:text-q-cyan transition-colors flex items-center justify-between">
                  <span>Quantan Pro</span>
                  <span className="text-[10px] bg-q-pink/20 text-q-pink px-1.5 py-0.2 rounded font-bold">POPULAR</span>
                </Link>
              </li>
              <li>
                <Link to="/store" className="hover:text-q-cyan transition-colors">
                  Quantan Spark (B&W)
                </Link>
              </li>
              <li>
                <Link to="/store" className="hover:text-q-cyan transition-colors">
                  Quantan Ultra (Dual Engine)
                </Link>
              </li>
              <li>
                <Link to="/partner" className="hover:text-q-cyan transition-colors">
                  Cloud Dashboard
                </Link>
              </li>
              <li>
                <Link to="/store" className="hover:text-q-cyan transition-colors">
                  Custom Branding Wraps
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Partner & Company */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Ecosystem
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/partner" className="hover:text-q-cyan transition-colors">
                  Partner ROI Calculator
                </Link>
              </li>
              <li>
                <Link to="/#locations" className="hover:text-q-cyan transition-colors">
                  Find a Kiosk Nearby
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-q-cyan transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-q-cyan transition-colors">
                  FAQs & Security
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-q-cyan transition-colors">
                  Support & Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Details */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Get in Touch
            </h4>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-q-orange shrink-0 mt-0.5" />
                <a href="tel:+918805270104" className="hover:text-white transition-colors">
                  +91 88052 70104
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-q-pink shrink-0 mt-0.5" />
                <a href="mailto:contact@quantan.in" className="hover:text-white transition-colors">
                  contact@quantan.in
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <a
                  href="https://wa.me/918805270104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition-colors"
                >
                  WhatsApp Business Chat
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-q-cyan shrink-0 mt-0.5" />
                <span>Quantan Innovations Pvt. Ltd., Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Big Outlined QUANTAN Wordmark that fills with gradient */}
        <div className="pt-12 pb-8 flex justify-center">
          <motion.div
            initial={{ opacity: 0.6, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full text-center"
          >
            <h2
              className="font-heading font-black tracking-tighter text-[13vw] leading-none select-none uppercase transition-all duration-700 hover:tracking-normal"
              style={{
                WebkitTextStroke: '1.5px rgba(255, 255, 255, 0.25)',
                color: 'transparent',
                backgroundImage: 'linear-gradient(135deg, #FF8A00 0%, #FF2E8A 35%, #C026D3 70%, #7C3AED 100%)',
                WebkitBackgroundClip: 'text',
              }}
            >
              QUANTAN
            </h2>
            <p className="mt-2 text-xs md:text-sm uppercase tracking-[0.4em] text-zinc-400 font-semibold">
              India's Self-Service Print ATM
            </p>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
          <p>© {currentYear} Quantan Innovations Pvt. Ltd. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-zinc-300 transition-colors">Privacy Policy</span>
            <span className="hover:text-zinc-300 transition-colors">Terms of Service</span>
            <span className="hover:text-zinc-300 transition-colors">SLA & Warranty</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
