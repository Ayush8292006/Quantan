import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function GradientButton({
  children,
  onClick,
  href,
  to,
  type = 'button',
  variant = 'primary', // 'primary', 'secondary', 'dark', 'whatsapp'
  size = 'md', // 'sm', 'md', 'lg'
  icon: Icon,
  className = '',
  disabled = false,
}) {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (disabled) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = btnRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.25;
    const y = (clientY - (top + height / 2)) * 0.25;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-xs font-bold gap-1.5',
    md: 'px-6 py-3 text-sm font-bold gap-2',
    lg: 'px-8 py-4 text-base font-extrabold gap-2.5',
  };

  const baseStyle = `relative inline-flex items-center justify-center rounded-2xl select-none transition-all duration-300 active:scale-95 cursor-pointer ${
    sizeClasses[size] || sizeClasses.md
  } ${className}`;

  const renderContent = () => (
    <>
      {children}
      {Icon && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  let variantMarkup = null;

  if (variant === 'primary') {
    variantMarkup = (
      <div className="relative group overflow-hidden rounded-2xl p-[2px]">
        {/* Animated Gradient Glow Border */}
        <span className="absolute inset-0 bg-gradient-to-r from-q-orange via-q-pink to-q-purple opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
        {/* Button Inner */}
        <span className={`relative flex items-center justify-center rounded-[14px] bg-gradient-to-r from-q-orange via-q-pink to-q-purple text-white shadow-lg shadow-q-pink/25 group-hover:shadow-q-pink/40 transition-all ${sizeClasses[size]}`}>
          {renderContent()}
        </span>
      </div>
    );
  } else if (variant === 'secondary') {
    variantMarkup = (
      <div className="relative group overflow-hidden rounded-2xl p-[2px] bg-ink">
        <span className={`relative flex items-center justify-center rounded-[14px] bg-white text-ink border-2 border-transparent group-hover:bg-mist transition-colors ${sizeClasses[size]}`}>
          <span className="font-extrabold flex items-center gap-2">
            {renderContent()}
          </span>
        </span>
      </div>
    );
  } else if (variant === 'whatsapp') {
    variantMarkup = (
      <div className="relative group overflow-hidden rounded-2xl p-[2px]">
        <span className="absolute inset-0 bg-emerald-500" />
        <span className={`relative flex items-center justify-center rounded-[14px] bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold shadow-lg shadow-emerald-600/20 transition-all ${sizeClasses[size]}`}>
          {renderContent()}
        </span>
      </div>
    );
  } else {
    // Dark variant
    variantMarkup = (
      <div className="relative group overflow-hidden rounded-2xl border-2 border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-md text-white transition-all">
        <span className={`flex items-center justify-center ${sizeClasses[size]}`}>
          {renderContent()}
        </span>
      </div>
    );
  }

  const motionProps = {
    ref: btnRef,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    animate: { x: offset.x, y: offset.y },
    transition: { type: 'spring', damping: 15, stiffness: 200, mass: 0.1 },
    className: 'inline-block group outline-none',
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...motionProps}
      >
        {variantMarkup}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      {...motionProps}
    >
      {variantMarkup}
    </motion.button>
  );
}
