import React from 'react'
import Lines from '@/components/Lines'

const ROWS = [
  ['Availability', 'Shop hours only', '24 / 7, unattended'],
  ['Waiting', 'Depends on the crowd', 'None. Self-service'],
  ['File privacy', 'Shared on WhatsApp, email or pen drives', 'Encrypted, auto-deleted in 10 minutes'],
  ['Payment', 'Cash and change', 'Exact amount via any UPI app'],
  ['Failed print', 'Argue at the counter', 'Automatic refund'],
  ['For the owner', 'Staff, rent, daily cash handling', 'Remote dashboard, daily settlement'],
]

export default function Compare() {
  return (
    <section className="wrap border-t hairline py-28 md:py-44">
      <p className="eyebrow mb-5">The difference</p>
      <Lines as="h2" className="display mb-16 max-w-4xl text-[clamp(40px,6vw,96px)]">
        {['A xerox shop,', <em key="a" className="text-aqua">reinvented.</em>]}
      </Lines>

      <div className="overflow-x-auto" data-lenis-prevent>
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="eyebrow">
              <th className="w-1/4 pb-5 font-normal" />
              <th className="w-[37.5%] pb-5 font-normal">Traditional shop</th>
              <th className="w-[37.5%] pb-5 font-normal text-aqua">Quantan</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([k, a, b]) => (
              <tr key={k} className="group border-t hairline transition-colors duration-500 hover:bg-bone/[0.03]">
                <td className="py-6 pr-4 text-bone/50">{k}</td>
                <td className="py-6 pr-6 text-bone/45 line-through decoration-bone/20">{a}</td>
                <td className="py-6 text-lg md:text-xl">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
