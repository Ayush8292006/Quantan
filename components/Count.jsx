"use client";
import { useEffect, useRef, useState } from "react";

const fmt = (n, dec) => n.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });

/* count-up number that starts when it scrolls into view (same easing / timing as the static build) */
export default function Count({ to, dec = 0, prefix = "", suffix = "" }) {
  const ref = useRef(null);
  const [text, setText] = useState("0");

  useEffect(() => {
    const el = ref.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, io;
    const run = () => {
      if (reduce) { setText(prefix + fmt(to, dec) + suffix); return; }
      const start = performance.now(), dur = 2200;
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        setText(prefix + fmt(to * e, dec) + suffix);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { run(); io.unobserve(en.target); } }), { threshold: 0.5 });
      io.observe(el);
    } else run();
    return () => { if (io) io.disconnect(); cancelAnimationFrame(raf); };
  }, [to, dec, prefix, suffix]);

  return <strong ref={ref}>{text}</strong>;
}
