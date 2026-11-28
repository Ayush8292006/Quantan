import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

/**
 * Slide in from Left or Right on Scroll
 */
export function ScrollSlideIn({
  children,
  direction = 'left', // 'left', 'right', 'up', 'down'
  distance = 70,
  delay = 0,
  duration = 0.6,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const getInitialPosition = () => {
    switch (direction) {
      case 'left':
        return { x: -distance, y: 0 };
      case 'right':
        return { x: distance, y: 0 };
      case 'up':
        return { x: 0, y: distance };
      case 'down':
        return { x: 0, y: -distance };
      default:
        return { x: -distance, y: 0 };
    }
  };

  const initial = { ...getInitialPosition(), opacity: 0 };
  const animate = isInView ? { x: 0, y: 0, opacity: 1 } : initial;

  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={animate}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Apple-style smooth cubic bezier
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Automatically types text out character-by-character when scrolled into view
 */
export function ScrollTypewriterText({
  text = '',
  className = '',
  charDelay = 0.035,
  startDelay = 0.1,
  gradient = false,
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  const characters = Array.from(text);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: charDelay,
        delayChildren: startDelay,
      },
    },
  };

  const charVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.15, ease: 'easeOut' },
    },
  };

  return (
    <motion.span
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={`inline-block ${gradient ? 'text-gradient' : ''} ${className}`}
    >
      {characters.map((char, index) => (
        <motion.span
          key={index}
          variants={charVariants}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
