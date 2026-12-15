import React from 'react'
import { Link } from 'react-router-dom'

const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
    <path d="M2 12L12 2M12 2H4.5M12 2V9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

const variants = {
  solid: 'bg-bone text-ink hover:bg-aqua',
  ghost: 'border border-bone/25 text-bone hover:border-bone hover:bg-bone/5',
  dark: 'bg-ink text-bone hover:bg-ink-3',
}

export default function Button({ to, href, children, variant = 'solid', arrow = true, className = '', ...rest }) {
  const cls = `group inline-flex h-12 items-center gap-3 rounded-full pl-6 pr-2 text-[15px] font-medium transition-colors duration-500 ease-premium ${variants[variant]} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink/10 transition-transform duration-500 ease-premium group-hover:rotate-45">
          <Arrow />
        </span>
      )}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}
