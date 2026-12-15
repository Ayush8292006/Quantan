"use client";
import { useEffect, useRef } from "react";

/* Intro curtain (home only, once per session): wordmark reveal + progress, then lift. */
export default function Curtain() {
  const ref = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    const curtain = ref.current, root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("q-intro") === "1"; } catch (e) {}
    if (seen || reduce) { root.classList.add("no-curtain", "intro-done"); return; }

    root.classList.remove("no-curtain", "intro-done");
    document.body.style.overflow = "hidden";
    const timers = [];
    let raf = 0, dead = false;
    const D = matchMedia("(max-width:900px)").matches ? 1100 : 1700, t0 = performance.now();
    /* failsafe: never leave the hero paused */
    timers.push(setTimeout(() => root.classList.add("intro-done"), 7000));
    const finish = () => timers.push(setTimeout(() => {
      curtain.classList.add("is-done"); root.classList.add("intro-done");
      document.body.style.overflow = "";
      try { sessionStorage.setItem("q-intro", "1"); } catch (e) {}
      timers.push(setTimeout(() => curtain.classList.add("is-gone"), 1300));
    }, 250));
    const step = (now) => {
      if (dead) return;
      const t = Math.min(1, (now - t0) / D), v = 1 - Math.pow(1 - t, 3);
      curtain.style.setProperty("--cp", v.toFixed(4));
      if (countRef.current) countRef.current.textContent = String(Math.round(v * 100)).padStart(2, "0");
      if (t < 1) raf = requestAnimationFrame(step); else finish();
    };
    raf = requestAnimationFrame(step);
    return () => { dead = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout); document.body.style.overflow = ""; };
  }, []);

  const letters = ["Q", "u", "a", "n", "t", "a", "n", "."];
  return (
    <div className="curtain" aria-hidden="true" ref={ref}>
      <div className="curtain__mark">
        {letters.map((l, i) => (
          <span key={i} className={"cl" + (i === 7 ? " cl--dot" : "")} style={{ "--n": i }}><i>{l}</i></span>
        ))}
      </div>
      <div className="curtain__bot"><span className="curtain__tag">Scan · Pay · Collect</span><span className="curtain__count" ref={countRef}>00</span></div>
      <div className="curtain__bar"><i></i></div>
    </div>
  );
}
