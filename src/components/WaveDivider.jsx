import React from 'react';

export default function WaveDivider({
  flip = false,
  fillColor = '#0B1B3A',
  className = '',
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${
        flip ? 'rotate-180' : ''
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-12 sm:h-20 md:h-24 object-cover"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF8A00" stopOpacity="0.4" />
            <stop offset="35%" stopColor="#FF2E8A" stopOpacity="0.5" />
            <stop offset="70%" stopColor="#C026D3" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#22C3EE" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        <path
          d="M0,32L60,42.7C120,53,240,75,360,80C480,85,600,75,720,58.7C840,43,960,21,1080,16C1200,11,1320,21,1380,26.7L1440,32L1440,120L1380,120C1320,120,1200,120,1080,120C960,120,840,120,720,120C600,120,480,120,360,120C240,120,120,120,60,120L0,120Z"
          fill={fillColor}
        />

        <path
          d="M0,32L60,42.7C120,53,240,75,360,80C480,85,600,75,720,58.7C840,43,960,21,1080,16C1200,11,1320,21,1380,26.7L1440,32"
          stroke="url(#waveStrokeGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}
