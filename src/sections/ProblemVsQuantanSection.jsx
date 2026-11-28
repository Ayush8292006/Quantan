import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Clock,
  Lock,
  UserX,
  CreditCard,
  FileQuestion,
  CheckCircle2,
  Sparkles,
  Zap,
  ArrowRight
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const PAIN_POINTS = [
  { icon: Clock, text: 'Shop closed at 8 PM before deadline morning', tag: 'Limited Hours' },
  { icon: UserX, text: 'Standing 7th in line behind 500-page thesis print jobs', tag: 'Long Queues' },
  { icon: Lock, text: 'Sharing personal WhatsApp number & files with strangers', tag: 'Privacy Risk' },
  { icon: FileQuestion, text: 'Explaining "odd pages first, 2 copies, portrait" repeatedly', tag: 'Misprints' },
  { icon: CreditCard, text: '"Bhaiya, ₹10 change nahi hai" — cash hassle', tag: 'Cash Headache' },
  { icon: AlertCircle, text: 'Your Aadhaar, resumes & IDs stay on shop PC recycle bin', tag: 'Data Leak' },
];

const QUANTAN_SOLUTIONS = [
  { step: '01', title: '24/7 Always Open', desc: 'Installed inside hostels, campuses & lobbies for round-the-clock printing' },
  { step: '02', title: 'Zero Queues', desc: 'Direct phone self-service — walk up, scan, and walk away in 45 seconds' },
  { step: '03', title: 'Zero-Knowledge Privacy', desc: 'Direct peer-to-cloud upload. Files automatically shred after 10 minutes' },
  { step: '04', title: 'Instant UPI Dynamic QR', desc: 'Pay exact rupees via GPay, PhonePe, Paytm with instant digital invoice' },
];

export default function ProblemVsQuantanSection() {
  const [sliderPos, setSliderPos] = useState(50); // percentage

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <section className="py-20 md:py-28 bg-mist/50 border-b border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="The Comparison"
          title="Why India Deserves a"
          gradientWord="Print ATM."
          subtitle="Traditional photocopy shops were designed in the 1990s. Quantan reimagines the entire document printing experience for the smartphone generation."
          align="center"
          className="mb-16"
        />

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Left: The Usual Xerox Shop (Frustrating) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-red-200/80 shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-red-500" />
                  <h3 className="font-heading font-black text-xl text-ink">
                    The Usual Xerox Shop
                  </h3>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-red-50 text-red-600 border border-red-200">
                  Outdated & Slow
                </span>
              </div>

              {/* Chat-bubble style pain points */}
              <div className="mt-6 space-y-3">
                {PAIN_POINTS.map((pain, idx) => {
                  const Icon = pain.icon;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.08 }}
                      className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-start gap-3 hover:bg-red-50/40 transition-colors"
                    >
                      <div className="p-1.5 rounded-xl bg-red-100 text-red-600 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs sm:text-sm font-semibold text-zinc-800">
                          "{pain.text}"
                        </p>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-red-500/80 shrink-0">
                        {pain.tag}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-medium">
              <span>Avg. Time Spent: 15 to 30 mins</span>
              <span className="text-red-600 font-bold">Privacy: Zero</span>
            </div>
          </motion.div>

          {/* Right: With Quantan (The ATM Experience) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-6 sm:p-8 rounded-3xl bg-ink text-white border-2 border-black shadow-xl flex flex-col justify-between relative overflow-hidden"
          >
            {/* Glow in background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-q-pink/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                  <h3 className="font-heading font-black text-xl text-white">
                    With Quantan Print ATM
                  </h3>
                </div>
                <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-gradient-to-r from-q-orange to-q-pink text-white">
                  60-Second Print
                </span>
              </div>

              {/* Quantan Clean Ticks */}
              <div className="mt-6 space-y-4">
                {QUANTAN_SOLUTIONS.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-q-orange to-q-pink text-white font-black text-xs flex items-center justify-center shrink-0">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-base text-white flex items-center gap-2">
                        <span>{item.title}</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </h4>
                      <p className="mt-0.5 text-xs sm:text-sm text-zinc-400">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="relative z-10 mt-8 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-q-cyan" />
                <span className="text-xs font-bold text-white">Under 60 seconds total. Zero queue.</span>
              </div>
              <span className="text-xs font-black uppercase text-gradient">100% Autonomous</span>
            </div>
          </motion.div>

        </div>

        {/* Interactive Before & After Drag Comparison Slider */}
        <div className="mt-16 bg-white p-6 sm:p-8 rounded-3xl border-2 border-black shadow-lg">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-6 border-b border-black/10 gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-q-pink">Visual Comparison</span>
              <h3 className="font-heading text-xl font-black text-ink">
                Old Xerox Shop Crowd vs. Sleek Quantan Kiosk
              </h3>
            </div>
            <p className="text-xs text-zinc-500 font-medium">
              Drag or hover the slider horizontally to compare
            </p>
          </div>

          <div
            onMouseMove={handleSliderMove}
            onTouchMove={(e) => {
              if (e.touches[0]) {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
                setSliderPos((x / rect.width) * 100);
              }
            }}
            className="relative mt-6 w-full h-72 sm:h-96 rounded-2xl overflow-hidden cursor-ew-resize select-none border-2 border-black/10"
          >
            {/* Background: Quantan Modern Kiosk Experience (Right Side) */}
            <div className="absolute inset-0 bg-[#0B1B3A] flex items-center justify-center p-6 text-white text-center">
              <div className="space-y-3 max-w-md">
                <span className="px-3 py-1 rounded-full bg-q-pink text-white text-xs font-bold uppercase">
                  Modern Quantan Experience
                </span>
                <h4 className="font-heading text-2xl font-black">
                  Zero Queues. Pure Self-Service.
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300">
                  Crisp laser document output, automated file shredding, and soundbox-confirmed instant UPI payment in a 3 sq.ft space.
                </p>
              </div>
            </div>

            {/* Foreground: Traditional Crowded Queue (Left Side with clipPath) */}
            <div
              className="absolute inset-0 bg-zinc-800 flex items-center justify-center p-6 text-white text-center overflow-hidden"
              style={{
                clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
              }}
            >
              <div className="space-y-3 max-w-md">
                <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase">
                  Traditional Xerox Shop
                </span>
                <h4 className="font-heading text-2xl font-black">
                  Chaos, Queues & Data Leaks
                </h4>
                <p className="text-xs sm:text-sm text-zinc-300">
                  Waiting 20 minutes in a crowded shop, sharing personal WhatsApp chats, and explaining paper settings to a busy operator.
                </p>
              </div>
            </div>

            {/* Drag Handle Bar */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-ink border-2 border-white text-white flex items-center justify-center shadow-lg text-[10px] font-bold">
                ⇄
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
