import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, Sparkles, CheckCircle2, ShieldCheck, Printer, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCounter from '../components/StatCounter';
import GradientButton from '../components/GradientButton';
import { STATS } from '../data/stats';

const FLIP_WORDS = ['Scan.', 'Upload.', 'Pay.', 'Print.'];

export default function HeroSection() {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isPrinting, setIsPrinting] = useState(false);
  const [printCount, setPrintCount] = useState(1);

  // Kinetic flip word cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIdx((prev) => (prev + 1) % FLIP_WORDS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const x = (clientX / window.innerWidth - 0.5) * 20;
    const y = (clientY / window.innerHeight - 0.5) * 20;
    setMousePos({ x, y });
  };

  const triggerPrintSimulation = () => {
    if (isPrinting) return;
    setIsPrinting(true);
    setPrintCount((c) => c + 1);
    setTimeout(() => {
      setIsPrinting(false);
    }, 3200);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-mist/80 via-white to-mist/40"
    >
      {/* Background radial gradient halos */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle,rgba(255,46,138,0.08)_0%,rgba(14,165,233,0.06)_50%,transparent_75%)] pointer-events-none blur-2xl" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-q-orange/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Kinetic Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left z-10">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border-2 border-black/10 shadow-sm text-xs font-bold text-ink"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="uppercase tracking-wider text-[11px] text-zinc-500 font-semibold">Self-Service ATM</span>
              <span className="text-zinc-300">|</span>
              <span className="text-gradient font-extrabold">Zero Waiting Line</span>
            </motion.div>

            {/* Kinetic Flip Board Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-2"
            >
              <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-3 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight font-heading leading-tight">
                <span className="text-ink">Just</span>
                {/* Flipping Word Box */}
                <span className="relative inline-flex items-center justify-center min-w-[210px] sm:min-w-[280px] h-[1.25em] px-3 rounded-2xl bg-black text-white overflow-hidden shadow-xl border-2 border-black">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentWordIdx}
                      initial={{ y: 50, opacity: 0, rotateX: -60 }}
                      animate={{ y: 0, opacity: 1, rotateX: 0 }}
                      exit={{ y: -50, opacity: 0, rotateX: 60 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute text-gradient text-center font-black"
                    >
                      {FLIP_WORDS[currentWordIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading tracking-tight text-ink">
                India's <span className="text-gradient">Print ATM.</span>
              </h1>
            </motion.div>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-xl text-zinc-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Print lab manuals, certificates, and documents instantly, securely, and anytime from your phone. Zero queue, 100% private file shredding, and instant UPI payments.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <Link to="/store" className="w-full sm:w-auto">
                <GradientButton variant="primary" size="lg" icon={ArrowUpRight} className="w-full sm:w-auto">
                  Start Your Kiosk Business
                </GradientButton>
              </Link>

              <a href="#locations" className="w-full sm:w-auto">
                <GradientButton variant="secondary" size="lg" icon={MapPin} className="w-full sm:w-auto">
                  Find a Kiosk Nearby
                </GradientButton>
              </a>
            </motion.div>

            {/* Micro Feature Proof Points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 pt-4 border-t border-black/5 max-w-lg mx-auto lg:mx-0 text-left"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-xs font-semibold text-zinc-700">&lt;60s Print</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-q-blue shrink-0" />
                <span className="text-xs font-semibold text-zinc-700">Auto-Deleted</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-q-pink shrink-0" />
                <span className="text-xs font-semibold text-zinc-700">UPI Native</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Quantan Pro Kiosk with Floating & Interactive Paper Output */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            {/* Ambient Kiosk Glow */}
            <div className="absolute w-80 h-80 bg-gradient-to-tr from-q-orange/20 via-q-pink/25 to-q-purple/20 rounded-full blur-3xl pointer-events-none" />

            {/* Parallax Container */}
            <motion.div
              animate={{
                x: mousePos.x,
                y: mousePos.y,
              }}
              transition={{ type: 'spring', damping: 20, stiffness: 150 }}
              className="relative z-10 flex flex-col items-center"
            >
              {/* Floating Kiosk wrapper */}
              <div className="relative animate-float-slow">
                {/* The Kiosk Image */}
                <div className="relative group cursor-pointer" onClick={triggerPrintSimulation}>
                  <img
                    src="/assets/images/kiosk-pro.png"
                    alt="Quantan Pro Self-Service Printing Kiosk"
                    className="w-72 sm:w-80 md:w-96 max-h-[580px] object-contain drop-shadow-[0_25px_35px_rgba(11,27,58,0.25)] transition-transform duration-500 group-hover:scale-102"
                  />

                  {/* Kiosk Status Indicator Tag */}
                  <div className="absolute -top-3 right-6 bg-white border-2 border-black rounded-full px-3 py-1 shadow-md flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                    <span className="text-[11px] font-bold text-ink">ATM ONLINE</span>
                  </div>

                  {/* Printed Sheet Ejection Animation */}
                  <AnimatePresence>
                    {isPrinting && (
                      <motion.div
                        initial={{ y: 0, opacity: 0, scale: 0.8, rotate: -2 }}
                        animate={{ y: 95, opacity: 1, scale: 1, rotate: 2 }}
                        exit={{ y: 180, opacity: 0, scale: 0.9 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-[48%] left-[24%] w-44 bg-white border-2 border-black rounded-lg p-2.5 shadow-2xl z-30 pointer-events-none"
                      >
                        <div className="flex items-center justify-between pb-1.5 border-b border-black/10">
                          <span className="text-[9px] font-black uppercase text-gradient">Quantan Doc</span>
                          <span className="text-[8px] font-mono text-zinc-400">#00{printCount}</span>
                        </div>
                        <div className="space-y-1.5 pt-1.5">
                          <div className="h-2 bg-zinc-200 rounded w-full" />
                          <div className="h-1.5 bg-zinc-100 rounded w-4/5" />
                          <div className="h-1.5 bg-zinc-100 rounded w-3/4" />
                          <div className="flex items-center justify-between pt-1">
                            <span className="text-[8px] font-bold text-emerald-600">✓ Laser Printed</span>
                            <span className="text-[7px] text-zinc-400">100% Private</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Interactive Button to Test Print */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerPrintSimulation();
                    }}
                    className="absolute -bottom-4 bg-white hover:bg-mist text-ink border-2 border-black rounded-2xl px-4 py-2 text-xs font-bold shadow-lg flex items-center gap-2 transition-all hover:scale-105 active:scale-95"
                  >
                    <Printer className="w-4 h-4 text-q-pink" />
                    <span>{isPrinting ? 'Dispensing Paper...' : 'Tap Kiosk to Test Print'}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Live Stats Strip with Count-Up */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 sm:mt-20 p-6 sm:p-8 bg-white border-2 border-black rounded-3xl shadow-[0_15px_30px_-10px_rgba(0,0,0,0.08)]"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-black/10">
            {/* Stat 1: Kiosks Live */}
            <div className="text-center px-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-ink">
                <StatCounter end={STATS.kiosksLive.value} suffix={STATS.kiosksLive.suffix} />
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500">
                {STATS.kiosksLive.label}
              </p>
            </div>

            {/* Stat 2: Cities */}
            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-ink">
                <StatCounter end={STATS.cities.value} suffix={STATS.cities.suffix} />
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500">
                {STATS.cities.label}
              </p>
            </div>

            {/* Stat 3: Pages Printed */}
            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-gradient">
                <StatCounter end={850} suffix="K+" />
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500">
                {STATS.pagesPrinted.label}
              </p>
            </div>

            {/* Stat 4: Kiosk Partners */}
            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-ink">
                <StatCounter end={STATS.partners.value} suffix={STATS.partners.suffix} />
              </div>
              <p className="mt-1 text-xs sm:text-sm font-bold uppercase tracking-wider text-zinc-500">
                {STATS.partners.label}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee Ribbon */}
      <div className="mt-12 py-3.5 bg-ink text-white overflow-hidden border-y-2 border-black flex select-none">
        <div className="flex shrink-0 animate-marquee items-center gap-8 whitespace-nowrap">
          {STATS.marqueeRibbon.concat(STATS.marqueeRibbon).map((item, idx) => (
            <span key={idx} className="text-xs sm:text-sm font-extrabold tracking-wide uppercase flex items-center gap-3">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-q-pink" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
