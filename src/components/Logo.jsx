import React from 'react'

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg width="30" height="30" viewBox="0 0 100 100" fill="none" aria-hidden>
        <circle cx="50" cy="46" r="30" stroke="currentColor" strokeWidth="9" />
        <path d="M22 76 Q 36 66 50 76 T 78 76" stroke="#43B5E8" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <span className="text-[22px] font-semibold leading-none tracking-tight">Quantan</span>
    </span>
  )
}
