import React, { useRef } from 'react'
import { gsap } from '@/lib/gsap'
import { useGsap } from '@/hooks/useGsap'
import Lines from '@/components/Lines'

/* ---------- small visuals for each step ---------- */
function QR() {
  const N = 21
  let seed = 11
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const inFinder = (r, c) => (r < 8 && c < 8) || (r < 8 && c > N - 9) || (r > N - 9 && c < 8)
  const cells = []
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!inFinder(r, c) && rnd() > 0.52) cells.push([r, c])
  const finder = (x, y) => (
    <g key={`${x}${y}`}>
      <rect x={x} y={y} width="7" height="7" fill="#08090C" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#F2EEE6" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#08090C" />
    </g>
  )
  return (
    <div className="relative rounded-3xl bg-bone p-5">
      <svg viewBox={`0 0 ${N} ${N}`} className="h-44 w-44 md:h-56 md:w-56" shapeRendering="crispEdges">
        {cells.map(([r, c]) => <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#08090C" />)}
        {finder(0, 0)}{finder(N - 7, 0)}{finder(0, N - 7)}
      </svg>
      <span data-scan className="absolute inset-x-5 top-5 h-0.5 bg-aqua shadow-[0_0_18px_2px_#43B5E8]" />
    </div>
  )
}

function Upload() {
  const files = [['Thesis_final.pdf', '2.4 MB'], ['Aadhaar_copy.pdf', '640 KB'], ['Lab_report_07.pdf', '1.1 MB']]
  return (
    <div className="w-full max-w-sm space-y-3">
      {files.map(([n, s], i) => (
        <div key={n} className={`flex items-center justify-between rounded-2xl border border-bone/10 bg-ink-3 px-5 py-4 ${i === 0 ? 'border-aqua/50' : ''}`}>
          <div>
            <div className="text-[15px]">{n}</div>
            <div className="eyebrow mt-1">{s}</div>
          </div>
          <span className={`grid h-6 w-6 place-items-center rounded-full ${i === 0 ? 'bg-aqua text-ink' : 'border border-bone/20'}`}>
            {i === 0 && <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6.5l2.5 2.5L10 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
          </span>
        </div>
      ))}
    </div>
  )
}

function Pay() {
  return (
    <div className="w-full max-w-sm rounded-3xl border border-bone/10 bg-ink-3 p-7">
      <div className="eyebrow">Amount</div>
      <div className="display mt-2 text-7xl">₹12<span className="text-bone/40">.00</span></div>
      <div className="mt-2 text-sm text-bone/50">6 pages · B/W · double-sided</div>
      <div className="mt-7 grid grid-cols-2 gap-2 text-sm">
        {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((a) => (
          <span key={a} className="rounded-full border border-bone/15 py-2 text-center text-bone/70">{a}</span>
        ))}
      </div>
    </div>
  )
}

function Collect() {
  return (
    <div className="relative h-64 w-64 md:h-72 md:w-72">
      <div className="absolute inset-x-0 top-6 h-3 rounded-full bg-ink" />
      <div className="absolute inset-x-6 top-0 z-10 h-10 rounded-t-2xl border border-bone/15 bg-ink-3" />
      {[0, 1, 2].map((i) => (
        <div key={i} data-sheet className="absolute left-1/2 top-7 h-44 w-40 -translate-x-1/2 rounded-sm bg-bone shadow-xl" style={{ opacity: 0 }}>
          <div className="space-y-2 p-4">
            {[70, 90, 55, 80, 40].map((w, k) => <div key={k} className="h-1 rounded bg-ink/20" style={{ width: `${w}%` }} />)}
          </div>
        </div>
      ))}
    </div>
  )
}

const STEPS = [
  { t: 'Scan', d: 'Point your phone camera at the QR on the kiosk screen. No app, no login.', v: <QR /> },
  { t: 'Upload', d: 'Pick a PDF or photo from your phone. Choose copies, colour and sides.', v: <Upload /> },
  { t: 'Pay', d: 'Pay the exact amount with any UPI app. If a print fails, it refunds itself.', v: <Pay /> },
  { t: 'Collect', d: 'Pages come out in seconds. Your file is wiped from the kiosk within 10 minutes.', v: <Collect /> },
]

export default function HowItWorks() {
  const section = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useGsap(() => {
    // small looping animations in visuals
    gsap.fromTo('[data-scan]', { y: 0 }, { y: 200, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true })
    const sheets = gsap.utils.toArray('[data-sheet]')
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
    sheets.forEach((s, i) =>
      tl.fromTo(s, { y: -40, opacity: 0 }, { y: 70 + i * 14, opacity: 1, duration: 1.1, ease: 'power2.out' }, i * 0.5)
    )

    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const dist = () => track.current.scrollWidth - window.innerWidth
      gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: {
          trigger: section.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => '+=' + dist(),
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (s) => (bar.current.style.transform = `scaleX(${s.progress})`),
        },
      })
    })
    return () => mm.revert()
  }, section)

  return (
    <section ref={section} id="how" className="relative flex flex-col justify-center overflow-hidden border-t hairline py-24 md:h-screen md:py-0">
      <div className="wrap mb-10 flex items-end justify-between gap-6 md:mb-14">
        <div>
          <p className="eyebrow mb-5">How it works</p>
          <Lines as="h2" className="display text-[clamp(40px,6vw,96px)]">
            {['From phone', <em key="x" className="text-aqua">to paper.</em>]}
          </Lines>
        </div>
        <p className="hidden max-w-[220px] text-sm text-bone/50 md:block">Four steps. Under a minute. Keep scrolling →</p>
      </div>

      <div ref={track} className="flex w-max flex-col gap-6 px-[var(--gutter)] md:flex-row md:gap-8">
        {STEPS.map((s, i) => (
          <article
            key={s.t}
            className="grid w-[calc(100vw-2*var(--gutter))] grid-rows-[auto_1fr] gap-8 rounded-[32px] border border-bone/10 bg-ink-2 p-7 md:h-[52vh] md:w-[min(64vw,880px)] md:grid-cols-2 md:grid-rows-1 md:p-12"
          >
            <div className="flex flex-col justify-between">
              <div className="display text-[clamp(72px,9vw,140px)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(242,238,230,0.35)]">
                0{i + 1}
              </div>
              <div>
                <h3 className="display text-5xl md:text-6xl">{s.t}</h3>
                <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-bone/60">{s.d}</p>
              </div>
            </div>
            <div className="grid min-h-[280px] place-items-center rounded-3xl bg-ink">{s.v}</div>
          </article>
        ))}
      </div>

      <div className="wrap mt-10 hidden md:block">
        <div className="h-px w-full bg-bone/10">
          <div ref={bar} className="h-px origin-left scale-x-0 bg-aqua" />
        </div>
      </div>
    </section>
  )
}
