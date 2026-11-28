import React, { useState, useRef } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, Printer, Volume2, VolumeX, RotateCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatCounter from '../components/StatCounter';
import GradientButton from '../components/GradientButton';
import { STATS } from '../data/stats';
import { playPrintSound } from '../utils/sound';
import Kiosk3DCanvas from '../components/3d/Kiosk3DCanvas';

const FLIP_WORDS = ['Scan.', 'Upload.', 'Pay.', 'Print.'];

export default function HeroSection() {
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const [isPrinting, setIsPrinting] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  React.useEffect(() => {
    return scrollYProgress.onChange((v) => setScrollProgress(v));
  }, [scrollYProgress]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWordIdx((prev) => (prev + 1) % FLIP_WORDS.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const triggerPrintSimulation = () => {
    if (isPrinting) return;
    setIsPrinting(true);

    if (soundEnabled) {
      playPrintSound();
    }

    setTimeout(() => {
      setIsPrinting(false);
    }, 3200);
  };

  return (
    <section
      ref={containerRef}
      className="relative pt-28 pb-16 md:pt-34 md:pb-22 bg-[#FAFAFA] border-b border-black/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Headline & Controls */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left z-10">
            {/* Status Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/15 shadow-sm text-xs font-semibold text-ink">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[11px] uppercase tracking-wider text-zinc-500 font-bold">Hardware ATM</span>
                <span className="text-zinc-300">/</span>
                <span className="text-ink font-bold">Zero Queue</span>
              </div>

              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-zinc-100 border border-black/10 text-[11px] font-semibold text-zinc-600 transition-colors cursor-pointer"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Audio: ON</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Audio: OFF</span>
                  </>
                )}
              </button>

              <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-zinc-100 text-[11px] font-mono text-zinc-500">
                <RotateCw className="w-3 h-3 text-q-cyan animate-spin-slow" />
                <span>3D WebGL Live Model</span>
              </span>
            </div>

            {/* Kinetic Typography */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-baseline justify-center lg:justify-start gap-x-3 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight font-heading leading-tight">
                <span className="text-ink">Just</span>
                <span className="relative inline-flex items-center justify-center min-w-[190px] sm:min-w-[260px] h-[1.25em] px-3.5 rounded-2xl bg-ink text-white overflow-hidden shadow-lg border-2 border-black">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentWordIdx}
                      initial={{ y: 35, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -35, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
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
            </div>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-zinc-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Self-service autonomous document printing. Scan the on-screen QR, upload your file directly, pay via UPI, and collect instant laser prints in under 60 seconds.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <Link to="/store" className="w-full sm:w-auto">
                <GradientButton variant="primary" size="lg" icon={ArrowUpRight} className="w-full sm:w-auto">
                  Start Your Kiosk Business
                </GradientButton>
              </Link>

              <a href="#locations" className="w-full sm:w-auto">
                <GradientButton variant="secondary" size="lg" icon={MapPin} className="w-full sm:w-auto">
                  Find Nearest Kiosk
                </GradientButton>
              </a>
            </div>

            {/* Hard metrics strip */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-black/10 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">Print Speed</span>
                <span className="font-heading font-black text-base text-ink">40 PPM Laser</span>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">File Lifetime</span>
                <span className="font-heading font-black text-base text-ink">10-Min Shred</span>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">Tray Size</span>
                <span className="font-heading font-black text-base text-ink">1,300 Sheets</span>
              </div>
            </div>
          </div>

          {/* Right Column: Real Interactive 3D WebGL Kiosk Canvas */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full h-[480px] sm:h-[540px] max-w-[380px] mx-auto flex flex-col items-center justify-center">
              
              {/* 3D WebGL Canvas Component */}
              <Kiosk3DCanvas
                isPrinting={isPrinting}
                baseColor="#FFFFFF"
                interactive={true}
                scrollProgress={scrollProgress}
                onPrintComplete={() => setIsPrinting(false)}
              />

              {/* 3D Interactive Helper Prompt */}
              <div className="absolute bottom-2 flex flex-col items-center gap-2 z-20">
                <button
                  onClick={triggerPrintSimulation}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-zinc-100 text-ink border-2 border-black text-xs font-black shadow-lg inline-flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
                >
                  <Printer className="w-4 h-4 text-q-pink" />
                  <span>{isPrinting ? 'Dispensing 3D Sheet...' : '⚡ Click to Test Print'}</span>
                </button>
                <span className="text-[10px] text-zinc-400 font-mono bg-white/90 px-2 py-0.5 rounded-full border border-black/10">
                  Drag to rotate 3D Kiosk 360°
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Grounded Live Stats Strip */}
        <div className="mt-14 sm:mt-18 p-6 sm:p-8 bg-white border-2 border-black rounded-2xl shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-black/10">
            <div className="text-center px-4">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-ink">
                <StatCounter end={STATS.kiosksLive.value} suffix={STATS.kiosksLive.suffix} />
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-500">
                {STATS.kiosksLive.label}
              </p>
            </div>

            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-ink">
                <StatCounter end={STATS.cities.value} suffix={STATS.cities.suffix} />
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-500">
                {STATS.cities.label}
              </p>
            </div>

            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-gradient">
                <StatCounter end={850} suffix="K+" />
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-500">
                {STATS.pagesPrinted.label}
              </p>
            </div>

            <div className="text-center px-4 pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-ink">
                <StatCounter end={STATS.partners.value} suffix={STATS.partners.suffix} />
              </div>
              <p className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-500">
                {STATS.partners.label}
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Marquee Ribbon */}
      <div className="mt-12 py-3 bg-ink text-white overflow-hidden border-y-2 border-black flex select-none">
        <div className="flex shrink-0 animate-marquee items-center gap-8 whitespace-nowrap">
          {STATS.marqueeRibbon.concat(STATS.marqueeRibbon).map((item, idx) => (
            <span key={idx} className="text-xs font-bold tracking-wider uppercase flex items-center gap-3">
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-q-pink" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
