import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    // Strictly disable on touch screens or users preferring reduced motion
    const touch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (touch || reducedMotion) {
      setIsTouch(true);
      return;
    }

    const onMouseMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    // Track clickable elements for magnetic expansion
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest('a') ||
        target.closest('button') ||
        target.closest('input') ||
        target.closest('select') ||
        target.closest('textarea') ||
        target.closest('[role="button"]') ||
        target.closest('.cursor-pointer')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseover', handleMouseOver);
    document.documentElement.addEventListener('mouseenter', onMouseEnter);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', handleMouseOver);
      document.documentElement.removeEventListener('mouseenter', onMouseEnter);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [isVisible]);

  if (isTouch || !isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[99998] overflow-hidden select-none">
      {/* Outer Gradient SVG Ring — Completely Transparent Center */}
      <motion.div
        className="absolute pointer-events-none"
        animate={{
          x: pos.x - (isHovered ? 24 : 15),
          y: pos.y - (isHovered ? 24 : 15),
          width: isHovered ? 48 : 30,
          height: isHovered ? 48 : 30,
          scale: isHovered ? 1.25 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 26,
          stiffness: 350,
          mass: 0.15,
        }}
      >
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_8px_rgba(255,46,138,0.4)]"
        >
          <defs>
            <linearGradient id="cursorGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF8A00" />
              <stop offset="35%" stopColor="#FF2E8A" />
              <stop offset="70%" stopColor="#C026D3" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
          </defs>
          {/* Transparent center circle with crisp gradient border */}
          <circle
            cx="50"
            cy="50"
            r="44"
            fill={isHovered ? 'rgba(255, 46, 138, 0.08)' : 'none'}
            stroke="url(#cursorGrad)"
            strokeWidth={isHovered ? 4 : 5}
            strokeDasharray={isHovered ? '6 4' : 'none'}
            className={isHovered ? 'animate-spin-slow' : ''}
          />
        </svg>
      </motion.div>

      {/* Center Small Tracking Dot */}
      <motion.div
        className="absolute rounded-full pointer-events-none bg-gradient-to-r from-q-pink to-q-magenta shadow-[0_0_6px_rgba(255,46,138,0.8)]"
        animate={{
          x: pos.x - 3,
          y: pos.y - 3,
          width: 6,
          height: 6,
          scale: isHovered ? 0 : 1,
          opacity: isHovered ? 0 : 1,
        }}
        transition={{
          type: 'spring',
          damping: 35,
          stiffness: 550,
          mass: 0.08,
        }}
      />
    </div>
  );
}
