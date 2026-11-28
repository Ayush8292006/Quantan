import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ScrollTypewriterText, ScrollSlideIn } from './ScrollAnimations';

export default function SectionHeading({
  badge,
  title,
  gradientWord,
  subtitle,
  align = 'center',
  isDark = false,
  className = '',
}) {
  const isCentered = align === 'center';
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <div
      ref={ref}
      className={`max-w-3xl ${
        isCentered ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {/* Pill Badge Sliding from Left */}
      {badge && (
        <ScrollSlideIn direction={isCentered ? 'down' : 'left'} distance={30} delay={0.05}>
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-4"
            style={{
              background: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(11, 27, 58, 0.05)',
              border: isDark ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid rgba(10, 10, 10, 0.1)',
              color: isDark ? '#22C3EE' : '#FF2E8A',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-q-pink animate-ping" />
            <span>{badge}</span>
          </div>
        </ScrollSlideIn>
      )}

      {/* Main Title with Automatic Typewriter on Scroll */}
      <h2
        className={`font-heading font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.15] ${
          isDark ? 'text-white' : 'text-ink'
        }`}
      >
        <ScrollTypewriterText text={title} charDelay={0.025} startDelay={0.1} />
        {gradientWord && (
          <>
            {' '}
            <ScrollTypewriterText
              text={gradientWord}
              gradient={true}
              charDelay={0.03}
              startDelay={0.1 + (title ? title.length * 0.02 : 0)}
              className="font-black"
            />
          </>
        )}
      </h2>

      {/* Subtitle Sliding from Up / Fade In */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-zinc-300' : 'text-zinc-600'
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
