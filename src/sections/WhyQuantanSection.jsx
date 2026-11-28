import React, { useState } from 'react';
import {
  Clock,
  ShieldCheck,
  Zap,
  Gauge,
  Layers,
  Leaf,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ScrollSlideIn } from '../components/ScrollAnimations';

export default function WhyQuantanSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section id="why-quantan" className="py-16 md:py-28 bg-[#FAFAFA] border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="Industrial Hardware"
          title="Engineered for High-Concurrency"
          gradientWord="Campus Rush."
          subtitle="Designed and fabricated in India to eliminate staff costs, protect confidential files, and deliver instant laser prints 24/7."
          align="center"
          className="mb-10 sm:mb-14"
        />

        {/* Mobile Swipe Notice */}
        <div className="flex md:hidden items-center justify-between mb-3 text-xs font-bold text-zinc-500 px-1">
          <span>Swipe features horizontally →</span>
          <span className="text-[10px] bg-black/5 px-2 py-0.5 rounded-full font-mono">6 Cards</span>
        </div>

        {/* Mobile: Horizontal Snap Slider | Desktop: Asymmetric Bento Grid */}
        <div className="flex md:grid md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          
          {/* Bento Card 1: 24/7 Standalone */}
          <div className="w-[85vw] sm:w-[380px] md:w-auto shrink-0 snap-center md:col-span-2">
            <ScrollSlideIn direction="left" distance={50} duration={0.6} className="h-full">
              <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-black/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-q-orange bg-q-orange/10 px-3 py-1 rounded-full">
                      Unattended Autonomy
                    </span>
                    <Clock className="w-5 h-5 text-zinc-500" />
                  </div>

                  <div className="mt-5 space-y-2">
                    <h3 className="font-heading font-black text-xl sm:text-2xl text-ink">
                      24/7/365 Standalone Operation
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
                      No shopkeeper needed. Installed directly inside engineering departments, hostel lobbies, and reading halls for late-night emergency lab submissions.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-black/10 flex flex-wrap items-center gap-4 text-xs font-bold text-zinc-600">
                  <span className="flex items-center gap-1.5 text-emerald-600">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Zero Payroll
                  </span>
                  <span>Cloud Diagnostics</span>
                  <span>Auto-Restart</span>
                </div>
              </div>
            </ScrollSlideIn>
          </div>

          {/* Bento Card 2: Zero-Knowledge File Shredding */}
          <div className="w-[85vw] sm:w-[380px] md:w-auto shrink-0 snap-center md:col-span-1 lg:col-span-2">
            <ScrollSlideIn direction="right" distance={50} duration={0.6} className="h-full">
              <div className="p-6 sm:p-8 rounded-3xl bg-ink text-white border-2 border-black shadow-md flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-bold uppercase tracking-wider text-q-cyan bg-white/10 px-3 py-1 rounded-full">
                      DPDP Act 2023 Compliant
                    </span>
                    <ShieldCheck className="w-5 h-5 text-q-cyan" />
                  </div>

                  <div className="mt-5 space-y-2">
                    <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
                      Zero-Knowledge Document Shredding
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      Documents are held temporarily in encrypted RAM strictly during raster printing and shredded permanently within 10 minutes.
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-4 text-xs font-bold text-zinc-400">
                  <span className="text-q-cyan">✓ 256-Bit TLS</span>
                  <span>✓ RAM-Only Processing</span>
                  <span>✓ Zero Storage</span>
                </div>
              </div>
            </ScrollSlideIn>
          </div>

          {/* Bento Card 3: 40 PPM Laser Speed */}
          <div className="w-[75vw] sm:w-[300px] md:w-auto shrink-0 snap-center">
            <ScrollSlideIn direction="left" distance={40} delay={0.05} className="h-full">
              <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-q-cyan/15 text-q-blue flex items-center justify-center mb-3">
                    <Gauge className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-black text-2xl sm:text-3xl text-ink">
                    40 <span className="text-base text-zinc-500 font-bold">PPM</span>
                  </h4>
                  <p className="font-bold text-xs sm:text-sm text-ink mt-0.5">High-Speed Laser</p>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    1.5 seconds per sheet. Prints a 60-page lab manual in under 90 seconds.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-bold text-zinc-500">
                  <span>Auto-Duplex</span>
                  <span className="text-q-blue">Instant Wake</span>
                </div>
              </div>
            </ScrollSlideIn>
          </div>

          {/* Bento Card 4: Dynamic UPI Native */}
          <div className="w-[75vw] sm:w-[300px] md:w-auto shrink-0 snap-center">
            <ScrollSlideIn direction="right" distance={40} delay={0.05} className="h-full">
              <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-black text-2xl text-ink">
                    Dynamic UPI
                  </h4>
                  <p className="font-bold text-xs sm:text-sm text-ink mt-0.5">GPay, PhonePe, Paytm</p>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    Dynamic QR per print job. Soundbox audio confirmation with 15-min auto-refund.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 text-[11px] font-bold text-emerald-600">
                  T+1 Daily Bank Settlement
                </div>
              </div>
            </ScrollSlideIn>
          </div>

          {/* Bento Card 5: High Capacity Tray */}
          <div className="w-[75vw] sm:w-[300px] md:w-auto shrink-0 snap-center">
            <ScrollSlideIn direction="left" distance={40} delay={0.1} className="h-full">
              <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-q-pink/15 text-q-pink flex items-center justify-center mb-3">
                    <Layers className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-black text-2xl sm:text-3xl text-ink">
                    1,300 <span className="text-base text-zinc-500 font-bold">Sheets</span>
                  </h4>
                  <p className="font-bold text-xs sm:text-sm text-ink mt-0.5">Dual Cassette Tray</p>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    Holds nearly 3 full reams of paper for 1–2 weeks of continuous printing.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 text-[11px] font-bold text-zinc-500">
                  Low-Paper WhatsApp Alert
                </div>
              </div>
            </ScrollSlideIn>
          </div>

          {/* Bento Card 6: Green Standby Power */}
          <div className="w-[75vw] sm:w-[300px] md:w-auto shrink-0 snap-center">
            <ScrollSlideIn direction="right" distance={40} delay={0.1} className="h-full">
              <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <h4 className="font-heading font-black text-2xl sm:text-3xl text-ink">
                    12W <span className="text-base text-zinc-500 font-bold">Standby</span>
                  </h4>
                  <p className="font-bold text-xs sm:text-sm text-ink mt-0.5">Ultra-Low Power</p>
                  <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                    Uses less power than an LED bulb on idle. Peak draw 85W. Standard 5A plug.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-black/10 text-[11px] font-bold text-emerald-600">
                  ~₹80/mo Electricity Draw
                </div>
              </div>
            </ScrollSlideIn>
          </div>

        </div>

      </div>
    </section>
  );
}
