import React, { useState } from 'react'

// items: [{ question, answer, category? }]
export default function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t hairline">
      {items.map((f, i) => {
        const on = open === i
        return (
          <li key={f.question} className="border-b hairline">
            <button
              onClick={() => setOpen(on ? -1 : i)}
              aria-expanded={on}
              className="group flex w-full items-start justify-between gap-6 py-7 text-left"
            >
              <span>
                {f.category && <span className="eyebrow mb-2 block">{f.category}</span>}
                <span className="text-xl transition-colors duration-300 group-hover:text-aqua md:text-2xl">{f.question}</span>
              </span>
              <span className={`relative mt-2 h-5 w-5 shrink-0 transition-transform duration-500 ease-premium ${on ? 'rotate-45' : ''}`}>
                <span className="absolute left-0 top-1/2 h-px w-full bg-bone" />
                <span className="absolute left-1/2 top-0 h-full w-px bg-bone" />
              </span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-700 ease-premium ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="max-w-3xl pb-8 leading-relaxed text-bone/60">{f.answer}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
