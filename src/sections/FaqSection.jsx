import React from 'react'
import Lines from '@/components/Lines'
import Faq from '@/components/Faq'
import { FAQS } from '@/data/faqs'

export default function FaqSection() {
  return (
    <section className="wrap border-t hairline py-28 md:py-44">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-5">FAQ</p>
          <Lines as="h2" className="display text-[clamp(40px,5vw,80px)]">
            {['Good', <em key="a" className="text-aqua">questions.</em>]}
          </Lines>
        </div>
        <div className="lg:col-span-8"><Faq items={FAQS} /></div>
      </div>
    </section>
  )
}
