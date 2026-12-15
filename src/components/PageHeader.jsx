import React from 'react'
import Lines from './Lines'

// Header used by inner pages (Kiosks / Partner / Contact)
export default function PageHeader({ eyebrow, title, children }) {
  return (
    <section className="wrap pt-40 pb-16 md:pt-52 md:pb-24">
      <p className="eyebrow mb-8" data-fade>{eyebrow}</p>
      <Lines as="h1" immediate delay={0.1} className="display text-[clamp(52px,9vw,148px)]">
        {title}
      </Lines>
      {children && (
        <p data-fade className="mt-10 max-w-xl text-lg leading-relaxed text-bone/60">{children}</p>
      )}
    </section>
  )
}
