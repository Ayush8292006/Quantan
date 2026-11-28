import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroLoader({ onComplete }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Check if reduced motion is requested
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 200 : 1350;

    const timer = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, duration);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#0B1B3A] text-white"
        >
          {/* Subtle background glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,46,138,0.18)_0,transparent_65%)] pointer-events-none" />

          <div className="relative flex flex-col items-center">
            {/* Animated SVG Q Drawing */}
            <svg
              width="110"
              height="110"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_0_35px_rgba(255,46,138,0.5)]"
            >
              <defs>
                <linearGradient id="loaderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF8A00" />
                  <stop offset="35%" stopColor="#FF2E8A" />
                  <stop offset="70%" stopColor="#C026D3" />
                  <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="loaderWaves" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#22C3EE" />
                </linearGradient>
              </defs>

              {/* Stroke animation circle */}
              <motion.circle
                cx="50"
                cy="44"
                r="30"
                stroke="url(#loaderGrad)"
                strokeWidth="11"
                strokeLinecap="round"
                initial={{ pathLength: 0, rotate: -90 }}
                animate={{ pathLength: 1, rotate: 0 }}
                transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
                style={{ originX: '50px', originY: '44px' }}
              />

              {/* Waves ripples */}
              <motion.path
                d="M 22 66 Q 38 56 52 66 T 82 66"
                stroke="url(#loaderWaves)"
                strokeWidth="7"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
              />
              <motion.path
                d="M 28 77 Q 44 68 58 77 T 88 77"
                stroke="#22C3EE"
                strokeWidth="5.5"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
              />
            </svg>

            {/* Wordmark and Subtitle */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-6 flex flex-col items-center text-center"
            >
              <div className="flex items-baseline gap-1.5">
                <span className="font-heading text-3xl font-extrabold tracking-tight text-white">
                  Quantan
                </span>
                <span className="text-xs uppercase font-bold tracking-widest text-q-cyan px-2 py-0.5 rounded-full bg-q-cyan/15 border border-q-cyan/30">
                  Pro
                </span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-300 font-semibold">
                India's Print ATM
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
