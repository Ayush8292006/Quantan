import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  ShieldCheck,
  Zap,
  Gauge,
  Layers,
  FileCheck,
  Leaf,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

export default function WhyQuantanSection() {
  return (
    <section id="why-quantan" className="py-20 md:py-28 bg-mist/60 border-b border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Engineered for India"
          title="Hardware & Software Built for"
          gradientWord="Zero Friction."
          subtitle="Every component in the Quantan Pro kiosk is custom-engineered for maximum reliability, extreme document security, and automated high-throughput operation."
          align="center"
          className="mb-16"
        />

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {/* Bento Card 1: 24/7 Access (Large Span 2 Cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2 p-8 rounded-3xl bg-white border-2 border-black shadow-sm hover:shadow-xl transition-all duration-300 relative overflow-hidden group"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-q-orange bg-q-orange/10 px-3 py-1 rounded-full border border-q-orange/20">
                Unattended Autonomy
              </span>
              <div className="relative w-12 h-12 rounded-full border-2 border-black flex items-center justify-center bg-mist">
                {/* Animated Clock Hands */}
                <div className="absolute w-0.5 h-4 bg-ink top-2 origin-bottom animate-spin-slow" />
                <div className="absolute w-0.5 h-3 bg-q-pink top-3 origin-bottom animate-spin" />
                <div className="w-1.5 h-1.5 rounded-full bg-black z-10" />
              </div>
            </div>

            <div className="mt-8 space-y-2">
              <h3 className="font-heading font-black text-2xl text-ink">
                24/7/365 Autonomous Operation
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed max-w-md">
                No store shutters, no lunch breaks, no holiday closures. Deployed inside campus libraries and hostels to serve late-night emergency submissions.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-black/5 flex items-center gap-6 text-xs font-bold text-zinc-500">
              <span className="text-emerald-600 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Always Ready
              </span>
              <span>Cloud Health Diagnostics</span>
              <span>Auto-Restart On Power Loss</span>
            </div>
          </motion.div>

          {/* Bento Card 2: Secure & Private (Auto-Delete Particles) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-1 lg:col-span-2 p-8 rounded-3xl bg-ink text-white border-2 border-black shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-q-pink/15 rounded-full blur-2xl pointer-events-none" />

            <div className="flex items-center justify-between relative z-10">
              <span className="text-xs font-black uppercase tracking-wider text-q-cyan bg-white/10 px-3 py-1 rounded-full border border-white/20">
                DPDP 2023 Compliant
              </span>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-q-orange to-q-pink flex items-center justify-center text-white shadow-md">
                <ShieldCheck className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-8 space-y-2 relative z-10">
              <h3 className="font-heading font-black text-2xl text-white">
                Zero-Knowledge Document Shredding
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                Files are decrypted directly into kiosk RAM for laser rendering and automatically wiped clean within 10 minutes. Zero human eyes, ever.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-4 text-xs font-bold text-zinc-400 relative z-10">
              <span className="text-q-cyan">✓ 256-Bit TLS</span>
              <span>✓ Auto-Purge Memory</span>
              <span>✓ Zero Data Retention</span>
            </div>
          </motion.div>

          {/* Bento Card 3: 40 PPM Speedometer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-q-cyan/15 text-q-blue flex items-center justify-center mb-4">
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
            <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] font-bold text-zinc-400">
              <span>Single or Duplex</span>
              <span className="text-q-blue">Instant Warm-up</span>
            </div>
          </motion.div>

          {/* Bento Card 4: UPI Native Payments */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="font-heading font-black text-2xl text-ink">
                Dynamic UPI
              </h4>
              <p className="font-bold text-sm text-ink mt-1">GPay, PhonePe, Paytm</p>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Unique dynamic QR generated per print job. Instant soundbox verification & auto-reversal if network interrupts.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-black/5 text-[11px] font-bold text-emerald-600 flex items-center gap-1">
              <span>Instant Payment Settlement</span>
            </div>
          </motion.div>

          {/* Bento Card 5: High Capacity Tray (1,300 sheets) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-q-pink/15 text-q-pink flex items-center justify-center mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="font-heading font-black text-3xl text-ink">
                1,300 <span className="text-base text-zinc-500 font-bold">Sheets</span>
              </h4>
              <p className="font-bold text-sm text-ink mt-1">Dual Cassette Trays</p>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                No need for daily paper refills. Holds nearly 3 full reams of paper for uninterrupted week-long printing.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-black/5 text-[11px] font-bold text-zinc-400">
              Low-Paper WhatsApp Alert
            </div>
          </motion.div>

          {/* Bento Card 6: Ultra Low Power Footprint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-6 rounded-3xl bg-white border-2 border-black shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
                <Leaf className="w-5 h-5" />
              </div>
              <h4 className="font-heading font-black text-3xl text-ink">
                12W <span className="text-base text-zinc-500 font-bold">Standby</span>
              </h4>
              <p className="font-bold text-sm text-ink mt-1">Green Energy Rating</p>
              <p className="text-xs text-zinc-500 mt-2 leading-relaxed">
                Uses less power than an LED bulb on idle. Peak draw just 85W during active laser heating. Runs on any 5A plug.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-black/5 text-[11px] font-bold text-emerald-600">
              ₹80/month electricity cost
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
