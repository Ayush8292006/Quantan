"use client";
import { useEffect, useRef, useState } from "react";
import { QUANTAN } from "@/lib/data";
import Link from "next/link";

const Arrow = () => (
  <span className="arr"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span>
);

/* tabbed product showcase (Spark / Pro / Ultra) */
export default function Models() {
  const P = QUANTAN.products;
  const [sel, setSel] = useState("pro");   // tab that is selected
  const [shown, setShown] = useState("pro"); // product currently rendered (swaps after the fade-out)
  const [out, setOut] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const pick = (key) => {
    if (key === sel) return;
    setSel(key);
    setOut(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => { setShown(key); setOut(false); }, 320);
  };

  const p = P[shown];
  const sw = "swap" + (out ? " is-out" : "");
  return (
    <section className="section section--cream" id="models" data-models>
      <div className="container">
        <div className="models__top">
          <div>
            <span className="eyebrow">The kiosks</span>
            <h2 className="h-lg lines" style={{ marginTop: 22 }}><span className="line"><span>Three machines.</span></span> <span className="line"><span><em>One standard.</em></span></span></h2>
          </div>
          <div className="tabs" role="tablist" aria-label="Choose a model" data-reveal="right">
            {["spark", "pro", "ultra"].map((k) => (
              <button key={k} role="tab" data-key={k} aria-selected={sel === k} onClick={() => pick(k)}>{P[k].short}</button>
            ))}
          </div>
        </div>
        <div className="models__grid">
          <div className="models__visual" data-m-visual data-model={shown} data-reveal="left">
            <span className="chip models__badge"><i></i><span data-m-badge>{p.badge}</span></span>
            <img src="/assets/images/kiosk-pro.png" alt="Quantan kiosk" width="819" height="1024" loading="lazy" />
            <div className="models__price"><small>Starting at</small><b data-m-price>{p.price}</b><small data-m-emi>EMI from {p.emi}</small></div>
          </div>
          <div className="models__panel" data-reveal="right" data-delay=".1">
            <h3 className={"h-md " + sw} data-m-name>Quantan <em>{p.short}</em></h3>
            <p className={"lead " + sw} data-m-tag>{p.tagline + " " + p.desc}</p>
            <dl className={"specs " + sw} data-m-specs>
              {p.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <ul className={"ticks " + sw} data-m-feats>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Link href="/store" className="btn">Compare all models <Arrow /></Link>
              <Link href="/contact" className="btn btn--ghost">Book a demo</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
