import React from 'react';
import {
  Clock,
  ShieldCheck,
  Zap,
  Gauge,
  Layers,
  Leaf,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ScrollSlideIn } from '../components/ScrollAnimations';

export default function WhyQuantanSection() {
  return (
    <section id="why-quantan" className="py-20 md:py-28 bg-[#FAFAFA] border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="Industrial Hardware"
          title="Engineered for High-Concurrency"
          gradientWord="Campus Rush."
          subtitle="Designed and fabricated in India to eliminate staff costs, protect confidential files, and deliver instant laser prints 24/7."
          align="center"
          className="mb-14"
        />

        {/* Asymmetric Bento Grid Sliding from Left & Right */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-5">
          
          {/* Bento Card 1: Slides from LEFT */}
          <ScrollSlideIn direction="left" distance={70} duration={0.6} className="md:col-span-2">
            <div className="p-8 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-black/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-q-orange bg-q-orange/10 px-3 py-1 rounded-full">
                    Unattended Autonomy
                  </span>
                  <Clock className="w-5 h-5 text-zinc-500" />
                </div>

                <div className="mt-6 space-y-2">
                  <h3 className="font-heading font-black text-2xl text-ink">
                    24/7/365 Standalone Operation
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed max-w-lg">
                    No shopkeeper needed. Installed directly inside engineering departments, hostel lobbies, and reading halls for late-night emergency lab submissions.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-black/10 flex flex-wrap items-center gap-6 text-xs font-bold text-zinc-600">
                <span className="flex items-center gap-1.5 text-emerald-600">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Zero Operator Payroll
                </span>
                <span>Cloud Health Diagnostics</span>
                <span>Auto-Restart On Power Restore</span>
              </div>
            </div>
          </ScrollSlideIn>

          {/* Bento Card 2: Slides from RIGHT */}
          <ScrollSlideIn direction="right" distance={70} duration={0.6} className="md:col-span-1 lg:col-span-2">
            <div className="p-8 rounded-3xl bg-ink text-white border-2 border-black shadow-md flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-q-cyan bg-white/10 px-3 py-1 rounded-full">
                    DPDP Act 2023 Compliant
                  </span>
                  <ShieldCheck className="w-5 h-5 text-q-cyan" />
                </div>

                <div className="mt-6 space-y-2">
                  <h3 className="font-heading font-black text-2xl text-white">
                    Zero-Knowledge Document Shredding
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Documents are held temporarily in encrypted RAM strictly during the raster printing process. Files are shredded permanently from cloud and local storage within 10 minutes.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-4 text-xs font-bold text-zinc-400">
                <span className="text-q-cyan">✓ 256-Bit TLS</span>
                <span>✓ RAM-Only Processing</span>
                <span>✓ Zero Persistent Storage</span>
              </div>
            </div>
          </ScrollSlideIn>

          {/* Bento Card 3: Slides from LEFT */}
          <ScrollSlideIn direction="left" distance={60} delay={0.1}>
            <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 rounded-xl bg-q-cyan/15 text-q-blue flex items-center justify-center mb-4">
                  <Gauge className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-black text-3xl text-ink">
                  40 <span className="text-base text-zinc-500 font-bold">PPM</span>
                </h4>
                <p className="font-bold text-sm text-ink mt-1">High-Speed Laser Engine</p>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  Prints at 1.5 seconds per sheet. Handles a 60-page lab manual in under 90 seconds flat.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-black/10 flex items-center justify-between text-[11px] font-bold text-zinc-500">
                <span>Auto-Duplex</span>
                <span className="text-q-blue">Instant Wake</span>
              </div>
            </div>
          </ScrollSlideIn>

          {/* Bento Card 4: Slides from RIGHT */}
          <ScrollSlideIn direction="right" distance={60} delay={0.1}>
            <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <Zap className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-black text-2xl text-ink">
                  Dynamic UPI
                </h4>
                <p className="font-bold text-sm text-ink mt-1">GPay, PhonePe, Paytm</p>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  Dynamic QR generated for the exact amount. Built-in audio prompt confirms payment; auto-refunds in 15 mins if network drops.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-black/10 text-[11px] font-bold text-emerald-600">
                Daily T+1 Bank Settlement
              </div>
            </div>
          </ScrollSlideIn>

          {/* Bento Card 5: Slides from LEFT */}
          <ScrollSlideIn direction="left" distance={60} delay={0.15}>
            <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 rounded-xl bg-q-pink/15 text-q-pink flex items-center justify-center mb-4">
                  <Layers className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-black text-3xl text-ink">
                  1,300 <span className="text-base text-zinc-500 font-bold">Sheets</span>
                </h4>
                <p className="font-bold text-sm text-ink mt-1">Dual Cassette Trays</p>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  No daily paper reload hassle. Holds nearly 3 full reams of paper for 1–2 weeks of continuous rush-hour printing.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-black/10 text-[11px] font-bold text-zinc-500">
                Low-Paper WhatsApp Alert
              </div>
            </div>
          </ScrollSlideIn>

          {/* Bento Card 6: Slides from RIGHT */}
          <ScrollSlideIn direction="right" distance={60} delay={0.15}>
            <div className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                  <Leaf className="w-5 h-5" />
                </div>
                <h4 className="font-heading font-black text-3xl text-ink">
                  12W <span className="text-base text-zinc-500 font-bold">Standby</span>
                </h4>
                <p className="font-bold text-sm text-ink mt-1">Ultra-Low Power Draw</p>
                <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                  Uses less energy than a night lamp on idle. Peak draw is just 85W during active laser heating. Runs on any 5A wall socket.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-black/10 text-[11px] font-bold text-emerald-600">
                ~₹80/mo Electricity Draw
              </div>
            </div>
          </ScrollSlideIn>

        </div>

      </div>
    </section>
  );
}
