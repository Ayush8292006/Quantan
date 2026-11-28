import React from 'react';

export default function QuantanLogo({
  size = 'default', // 'sm', 'default', 'lg', 'hero'
  showWordmark = true,
  showPro = true,
  isDark = false,
  className = '',
}) {
  const sizeMap = {
    sm: { height: 28, qSize: 26, fontSize: 'text-lg', proSize: 'text-[9px]' },
    default: { height: 38, qSize: 36, fontSize: 'text-2xl', proSize: 'text-[11px]' },
    lg: { height: 52, qSize: 48, fontSize: 'text-3xl', proSize: 'text-xs' },
    hero: { height: 72, qSize: 68, fontSize: 'text-5xl', proSize: 'text-sm' },
  };

  const config = sizeMap[size] || sizeMap.default;

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* SVG Q Ring with Rainbow Gradient + Cyan Waves */}
      <svg
        width={config.qSize}
        height={config.qSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 hover:rotate-6"
      >
        <defs>
          <linearGradient id="qRainbowGrad" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor="#FF8A00" />
            <stop offset="35%" stopColor="#FF2E8A" />
            <stop offset="70%" stopColor="#C026D3" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="waveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#22C3EE" />
          </linearGradient>
          <linearGradient id="waveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22C3EE" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>

        {/* The Q Ring */}
        <circle
          cx="50"
          cy="44"
          r="30"
          stroke="url(#qRainbowGrad)"
          strokeWidth="11"
          strokeLinecap="round"
        />

        {/* Waves rippling under/through the Q */}
        <path
          d="M 22 66 Q 38 56 52 66 T 82 66"
          stroke="url(#waveGrad1)"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 28 77 Q 44 68 58 77 T 88 77"
          stroke="url(#waveGrad2)"
          strokeWidth="5.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      {/* Wordmark */}
      {showWordmark && (
        <div className="flex items-baseline leading-none">
          <span
            className={`font-heading font-extrabold tracking-tight ${
              isDark ? 'text-white' : 'text-[#0B1B3A]'
            } ${config.fontSize}`}
          >
            Quantan
          </span>
          {showPro && (
            <span
              className={`ml-1 font-heading font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full ${
                isDark
                  ? 'bg-q-cyan/20 text-q-cyan border border-q-cyan/40'
                  : 'bg-q-blue/10 text-q-blue border border-q-blue/20'
              } ${config.proSize}`}
            >
              Pro
            </span>
          )}
        </div>
      )}
    </div>
  );
}
