import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Lock,
  UserX,
  CreditCard,
  FileQuestion,
  AlertCircle,
  CheckCircle2,
  Zap,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ScrollSlideIn } from '../components/ScrollAnimations';

const PAIN_POINTS = [
  { icon: Clock, text: 'Shop shut down at 8 PM before deadline morning', tag: 'Limited Hours' },
  { icon: UserX, text: 'Standing 7th in line behind 200-page thesis print jobs', tag: '30-Min Queues' },
  { icon: Lock, text: 'Sharing personal WhatsApp number & files with strangers', tag: 'Privacy Risk' },
  { icon: FileQuestion, text: 'Explaining "odd pages first, 2 copies, stapled" repeatedly', tag: 'Misprints' },
  { icon: CreditCard, text: '"Bhaiya, ₹10 change nahi hai" — cash change headaches', tag: 'Cash Hassle' },
  { icon: AlertCircle, text: 'Your Aadhaar, resumes & IDs stay on shop PC downloads folder', tag: 'Data Leaks' },
];

const QUANTAN_SOLUTIONS = [
  { step: '01', title: '24/7 Always Online', desc: 'Installed inside campuses and lobbies for round-the-clock emergency submissions' },
  { step: '02', title: 'Zero Waiting Queue', desc: 'Direct phone self-service — scan QR, upload file, and collect within 45 seconds' },
  { step: '03', title: 'Zero-Knowledge Privacy', desc: 'Encrypted peer-to-cloud upload. Files automatically shred after 10 minutes' },
  { step: '04', title: 'Dynamic UPI QR', desc: 'Pay exact rupees via GPay, PhonePe, Paytm with instant digital invoice' },
];

export default function ProblemVsQuantanSection() {
  const [sliderPos, setSliderPos] = useState(50);

  const handleSliderMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  return (
    <section className="py-20 md:py-28 bg-[#FAFAFA] border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="Direct Comparison"
          title="Why India Deserves a"
          gradientWord="Print ATM."
          subtitle="Traditional photocopy shops were designed in the 1990s. Quantan re-engineers document printing from the ground up for the smartphone generation."
          align="center"
          className="mb-14"
        />

        {/* Comparison Grid Sliding from Left and Right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          
          {/* Left: The Usual Xerox Shop — SLIDES IN FROM LEFT */}
          <ScrollSlideIn direction="left" distance={90} duration={0.7} className="h-full">
            <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-red-200 shadow-sm flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                    <h3 className="font-heading font-black text-xl text-ink">
                      The Usual Xerox Shop
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-200">
                    Outdated & Slow
                  </span>
                </div>

                <div className="mt-6 space-y-2.5">
                  {PAIN_POINTS.map((pain, idx) => {
                    const Icon = pain.icon;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-zinc-50 border border-zinc-200/80 flex items-start gap-3 transition-transform hover:-translate-x-1"
                      >
                        <div className="p-1 rounded-lg bg-red-100 text-red-600 shrink-0 mt-0.5">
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
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500 font-medium">
                <span>Avg. Wait: 15–30 mins</span>
                <span className="text-red-600 font-bold">Privacy: Zero</span>
              </div>
            </div>
          </ScrollSlideIn>

          {/* Right: With Quantan — SLIDES IN FROM RIGHT */}
          <ScrollSlideIn direction="right" distance={90} duration={0.7} className="h-full">
            <div className="p-6 sm:p-8 rounded-3xl bg-ink text-white border-2 border-black shadow-xl flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <h3 className="font-heading font-black text-xl text-white">
                      With Quantan Print ATM
                    </h3>
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 text-q-cyan">
                    Under 60s Total
                  </span>
                </div>

                <div className="mt-6 space-y-3">
                  {QUANTAN_SOLUTIONS.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5 transition-transform hover:translate-x-1"
                    >
                      <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-q-orange to-q-pink text-white font-black text-xs flex items-center justify-center shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-sm sm:text-base text-white flex items-center gap-2">
                          <span>{item.title}</span>
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        </h4>
                        <p className="mt-0.5 text-xs text-zinc-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-zinc-300">
                <span className="flex items-center gap-1.5 text-white">
                  <Zap className="w-4 h-4 text-q-cyan" />
                  <span>Zero queue. Zero operator misprints.</span>
                </span>
                <span className="text-q-pink uppercase text-[11px]">100% Autonomous</span>
              </div>
            </div>
          </ScrollSlideIn>

        </div>

        {/* Interactive Before & After Drag Comparison Slider */}
        <ScrollSlideIn direction="up" distance={60} delay={0.2}>
          <div className="mt-14 bg-white p-6 sm:p-8 rounded-3xl border-2 border-black shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-black/10 gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-q-pink">Interactive Visual Slider</span>
                <h3 className="font-heading font-black text-lg sm:text-xl text-ink">
                  Old Xerox Shop Chaos vs. Modern Quantan Kiosk
                </h3>
              </div>
              <p className="text-xs text-zinc-400 font-medium">
                Drag horizontally to compare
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
              className="relative mt-5 w-full h-64 sm:h-80 rounded-2xl overflow-hidden cursor-ew-resize select-none border-2 border-black"
            >
              <div className="absolute inset-0 bg-[#0B1B3A] flex items-center justify-center p-6 text-white text-center">
                <div className="space-y-2 max-w-md">
                  <span className="px-3 py-1 rounded-full bg-q-pink text-white text-xs font-bold uppercase">
                    Modern Quantan Experience
                  </span>
                  <h4 className="font-heading text-xl sm:text-2xl font-black">
                    Zero Queues. Pure Self-Service.
                  </h4>
                  <p className="text-xs text-zinc-300">
                    Instant laser document output, automated file shredding, and soundbox-confirmed UPI payment in a 3 sq.ft space.
                  </p>
                </div>
              </div>

              <div
                className="absolute inset-0 bg-zinc-800 flex items-center justify-center p-6 text-white text-center overflow-hidden"
                style={{
                  clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)`,
                }}
              >
                <div className="space-y-2 max-w-md">
                  <span className="px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold uppercase">
                    Traditional Xerox Shop
                  </span>
                  <h4 className="font-heading text-xl sm:text-2xl font-black">
                    Chaos, Queues & Data Leaks
                  </h4>
                  <p className="text-xs text-zinc-300">
                    Waiting 20 minutes in a crowded shop, sharing personal WhatsApp chats, and explaining paper settings repeatedly.
                  </p>
                </div>
              </div>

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
        </ScrollSlideIn>

      </div>
    </section>
  );
}
