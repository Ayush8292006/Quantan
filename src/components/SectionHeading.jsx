import React from 'react';
import { motion } from 'framer-motion';

export default function SectionHeading({
  badge,
  title,
  gradientWord,
  subtitle,
  align = 'center', // 'center', 'left'
  isDark = false,
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={`max-w-3xl ${
        isCentered ? 'mx-auto text-center' : 'text-left'
      } ${className}`}
    >
      {/* Pill Badge */}
      {badge && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-4"
          style={{
            background: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(11, 27, 58, 0.05)',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.15)' : '1px solid rgba(10, 10, 10, 0.1)',
            color: isDark ? '#22C3EE' : '#FF2E8A',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-q-pink animate-ping" />
          <span>{badge}</span>
        </motion.div>
      )}

      {/* Main Title */}
      <motion.h2
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className={`font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.12] ${
          isDark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}{' '}
        {gradientWord && (
          <span className="text-gradient inline-block font-black">
            {gradientWord}
          </span>
        )}
      </motion.h2>

      {/* Subtitle */}
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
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
