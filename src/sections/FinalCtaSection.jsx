import React from 'react';
import { ArrowUpRight, MessageSquare, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollSlideIn, ScrollTypewriterText } from '../components/ScrollAnimations';

export default function FinalCtaSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden bg-gradient-to-r from-q-orange via-q-pink to-q-purple text-white">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text SLIDES IN FROM LEFT */}
          <ScrollSlideIn direction="left" distance={80} duration={0.7} className="lg:col-span-8 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-xs font-black uppercase tracking-wider text-white border border-white/30">
              <Sparkles className="w-3.5 h-3.5" />
              <span>India's Smartest Printing Network</span>
            </div>

            <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
              <ScrollTypewriterText text="Ready to Upgrade to the" charDelay={0.03} />
              <br className="hidden sm:inline" />
              <ScrollTypewriterText text="Print ATM Era?" charDelay={0.035} startDelay={0.6} />
            </h2>

            <p className="text-base sm:text-xl text-white/90 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
              Whether you are a student tired of queueing at Xerox shops, or a business owner looking for a high-ROI automated revenue stream — Quantan is ready for you.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link to="/store" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-ink hover:bg-black text-white font-heading font-black text-base shadow-2xl flex items-center justify-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer">
                  <span>Explore Quantan Store</span>
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </Link>

              <a
                href="https://wa.me/918805270104"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white hover:bg-zinc-100 text-ink font-heading font-black text-base shadow-2xl flex items-center justify-center gap-2.5 transition-all hover:scale-105 active:scale-95 border-2 border-transparent"
              >
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                <span>Talk to Specialist on WhatsApp</span>
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-bold text-white/80">
              <span>✓ Free Pan-India Delivery</span>
              <span>✓ Plug & Start in 5 Minutes</span>
              <span>✓ 100% Retained Revenue</span>
            </div>
          </ScrollSlideIn>

          {/* Right Kiosk Image SLIDES IN FROM RIGHT */}
          <ScrollSlideIn direction="right" distance={80} duration={0.7} className="lg:col-span-4 flex justify-center">
            <img
              src="/assets/images/kiosk-pro.png"
              alt="Quantan Pro Kiosk"
              className="w-64 sm:w-72 max-h-[460px] object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]"
            />
          </ScrollSlideIn>

        </div>
      </div>
    </section>
  );
}
