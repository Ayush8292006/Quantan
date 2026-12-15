import React, { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFadeIns, usePageTitle } from '@/hooks/useGsap'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/Button'
import { PRODUCTS } from '@/data/products'
import { submitBookingLead, validateIndianPhone, validateEmail, generateWhatsAppLink } from '@/services/booking'

const TYPES = ['Buy / book a kiosk', 'Become a partner', 'Campus or institution', 'Support', 'Something else']

export default function ContactPage() {
  const ref = useRef(null)
  const [params] = useSearchParams()
  const model = PRODUCTS.find((p) => p.id === params.get('model'))
  usePageTitle('Contact — Quantan')
  useFadeIns(ref)

  const [f, setF] = useState({
    name: '', phone: '', email: '', city: '',
    type: TYPES[0],
    message: model ? `I'm interested in the ${model.name}.` : '',
  })
  const [err, setErr] = useState({})
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(null)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    const er = {}
    if (!f.name.trim()) er.name = 'Please enter your name'
    const phone = validateIndianPhone(f.phone)
    if (!phone) er.phone = 'Enter a valid 10-digit mobile number'
    if (f.email && !validateEmail(f.email)) er.email = 'Enter a valid email'
    if (!f.message.trim()) er.message = 'Tell us a little about what you need'
    setErr(er)
    if (Object.keys(er).length) return
    setBusy(true)
    const res = await submitBookingLead({ ...f, phone })
    setBusy(false)
    setDone(res)
  }

  const Field = ({ k, label, type = 'text', ...rest }) => (
    <label className="block">
      <span className="eyebrow">{label}</span>
      <input className="field" type={type} value={f[k]} onChange={set(k)} {...rest} />
      {err[k] && <span className="mt-2 block text-sm text-red-300">{err[k]}</span>}
    </label>
  )

  return (
    <main ref={ref}>
      <PageHeader eyebrow="Contact" title={['Let’s get you', <em key="a" className="text-aqua">printing.</em>]}>
        Tell us where you want a kiosk, or what you’d like to know. We usually reply within a working day.
      </PageHeader>

      <section className="wrap grid gap-16 border-t hairline pb-32 pt-16 lg:grid-cols-12">
        <aside data-fade className="space-y-10 lg:col-span-4">
          {[
            ['Call', '+91 88052 70104', 'tel:+918805270104'],
            ['Email', 'contact@quantan.in', 'mailto:contact@quantan.in'],
          ].map(([k, v, h]) => (
            <div key={k}>
              <div className="eyebrow mb-2">{k}</div>
              <a href={h} className="display text-3xl transition-colors hover:text-aqua md:text-4xl">{v}</a>
            </div>
          ))}
          <div>
            <div className="eyebrow mb-3">Fastest way</div>
            <Button href={generateWhatsAppLink({ modelName: model?.name || 'Quantan Pro' })} target="_blank" rel="noreferrer" variant="ghost">Message on WhatsApp</Button>
          </div>
        </aside>

        <div data-fade className="lg:col-span-8">
          {done ? (
            <div className="rounded-[32px] border border-aqua/30 bg-ink-2 p-10 md:p-14">
              <p className="eyebrow mb-4 text-aqua">Received</p>
              <h2 className="display text-5xl md:text-6xl">Thank you, {f.name.split(' ')[0]}.</h2>
              <p className="mt-5 max-w-lg text-bone/60">{done.message}</p>
              <p className="mt-6 font-mono text-sm text-bone/50">Reference: {done.bookingId}</p>
              <div className="mt-8">
                <Button href={generateWhatsAppLink({ modelName: model?.name || 'Quantan Pro', name: f.name, city: f.city })} target="_blank" rel="noreferrer">Continue on WhatsApp</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="space-y-9">
              <div className="grid gap-9 md:grid-cols-2">
                <Field k="name" label="Your name" autoComplete="name" />
                <Field k="phone" label="Mobile number" type="tel" autoComplete="tel" placeholder="98765 43210" />
                <Field k="email" label="Email (optional)" type="email" autoComplete="email" />
                <Field k="city" label="City" autoComplete="address-level2" />
              </div>
              <label className="block">
                <span className="eyebrow">I’m here to</span>
                <select className="field appearance-none" value={f.type} onChange={set('type')}>
                  {TYPES.map((t) => <option key={t} className="bg-ink text-bone">{t}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="eyebrow">Message</span>
                <textarea className="field min-h-[120px] resize-none" value={f.message} onChange={set('message')} />
                {err.message && <span className="mt-2 block text-sm text-red-300">{err.message}</span>}
              </label>
              <Button type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</Button>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
