/* scroll.js — smooth, inertial scroll-linked animation engine (no dependencies)
   data-scrub="pin|view|enter" -> writes --p (0..1), eased so motion feels silky
   .hs horizontal track | .words word-by-word | [data-drift] rows | [data-parallax] | [data-reveal]

   Ported 1:1 from the static build; the only change is that everything is wrapped
   in initScroll() which returns a cleanup function, so it can run per page in Next.js. */

export function initScroll() {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const lite = matchMedia("(max-width:900px)").matches; // phones/tablets: static layout, no scroll-scrubbing
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const cleanups = [];
  let dead = false;

  /* reveals */
  $$(".lines").forEach((w) => $$(".line", w).forEach((l, i) => l.style.setProperty("--i", i)));
  const revealEls = $$("[data-reveal], .lines");
  revealEls.forEach((e) => { const d = e.getAttribute("data-delay"); if (d) e.style.setProperty("--d", d + "s"); });
  if (reduce || !("IntersectionObserver" in window)) revealEls.forEach((e) => e.classList.add("is-in"));
  else {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach((e) => io.observe(e));
    cleanups.push(() => io.disconnect());
  }

  const done = () => { dead = true; cleanups.forEach((f) => f()); };
  if (lite) return done; // mobile: plain flowing page, only gentle fade-ins above

  /* split words */
  const wordBlocks = $$(".words").map((el) => {
    const original = el.innerHTML;
    const out = [];
    const walk = (node, em) => Array.from(node.childNodes).forEach((n) => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) return f.appendChild(document.createTextNode(" "));
          const s = document.createElement("span"); s.className = "w" + (em ? " em" : ""); s.textContent = p; out.push(s); f.appendChild(s);
        });
        n.replaceWith(f);
      } else if (n.nodeType === 1) walk(n, em || n.tagName === "EM");
    });
    walk(el, false);
    el.setAttribute("aria-label", el.textContent);
    cleanups.push(() => { el.innerHTML = original; el.removeAttribute("aria-label"); });
    return { el, words: out, host: el.closest("[data-scrub]"), cur: 0 };
  });

  /* horizontal scroll sections */
  const hs = $$(".hs").map((el) => ({ el, track: el.querySelector(".hs__track"), dist: 0, cur: 0 }));
  let lastW = 0, lastH = 0;
  function measure(force) {
    const w = innerWidth, h = innerHeight;
    if (!force && w === lastW && Math.abs(h - lastH) < 140) return; // ignore mobile URL-bar resize
    lastW = w; lastH = h;
    hs.forEach((s) => { s.dist = Math.max(0, s.track.scrollWidth - w); s.el.style.height = h + s.dist + "px"; });
  }
  measure(true);
  const onResize = () => { measure(); kick(); };
  const onLoad = () => { measure(true); kick(); };
  addEventListener("resize", onResize);
  addEventListener("load", onLoad);
  cleanups.push(() => { removeEventListener("resize", onResize); removeEventListener("load", onLoad); hs.forEach((s) => (s.el.style.height = "")); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (dead) return; measure(true); kick(); });

  const scrubs = $$("[data-scrub]").map((el) => ({ el, mode: el.getAttribute("data-scrub"), cur: null }));
  const drifts = $$("[data-drift]").map((el) => ({ el, dir: parseFloat(el.getAttribute("data-drift")) || 1, cur: null }));
  const parallax = $$("[data-parallax]");
  const dark = $$("[data-dark-at]");
  const pin = (r, vh) => clamp(-r.top / Math.max(1, r.height - vh), 0, 1);
  const view = (r, vh) => clamp((vh - r.top) / (vh + r.height), 0, 1);
  const enter = (r, vh) => clamp((vh - r.top) / (vh * 0.8), 0, 1);

  const ease = (o, t, k) => (Math.abs(t - o) < 0.0006 ? t : o + (t - o) * k);
  let raf = 0, last = performance.now();
  function frame(now) {
    raf = 0;
    if (dead) return;
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 9); // frame-rate independent smoothing
    const vh = innerHeight; let busy = false;

    scrubs.forEach((s) => {
      const r = s.el.getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return;
      const t = s.mode === "view" ? view(r, vh) : s.mode === "enter" ? enter(r, vh) : pin(r, vh);
      if (s.cur === null) s.cur = t;
      const n = ease(s.cur, t, k); if (n !== t) busy = true; s.cur = n;
      s.el.style.setProperty("--p", n.toFixed(4));
    });
    hs.forEach((h) => {
      const r = h.el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const t = pin(r, vh); const n = ease(h.cur, t, k); if (n !== t) busy = true; h.cur = n;
      h.el.style.setProperty("--p", n.toFixed(4)); h.el.style.setProperty("--hx", (n * h.dist).toFixed(1));
    });
    wordBlocks.forEach((b) => {
      const r = (b.host || b.el).getBoundingClientRect();
      if (r.bottom < -vh * 0.5 || r.top > vh * 1.5) return;
      const t = b.host ? pin(r, vh) : clamp((vh * 0.85 - r.top) / (vh * 0.6), 0, 1);
      const n = ease(b.cur, t, k); if (n !== t) busy = true; b.cur = n;
      const x = clamp((n - 0.06) / 0.78, 0, 1) * b.words.length;
      b.words.forEach((w, i) => w.style.setProperty("--o", clamp(x - i, 0, 1).toFixed(2)));
    });
    drifts.forEach((d) => {
      const r = d.el.getBoundingClientRect();
      if (r.bottom < -vh || r.top > vh * 2) return;
      const t = view(r, vh); if (d.cur === null) d.cur = t;
      const n = ease(d.cur, t, k); if (n !== t) busy = true; d.cur = n;
      d.el.style.transform = `translate3d(${((-0.18 + d.dir * (n - 0.5) * 0.5) * 100).toFixed(2)}%,0,0)`;
    });
    parallax.forEach((el) => {
      const r = el.getBoundingClientRect(); if (r.bottom < -vh || r.top > vh * 2) return;
      el.style.transform = `translate3d(0,${((view(r, vh) - 0.5) * (parseFloat(el.dataset.parallax) || 0.1) * 400).toFixed(1)}px,0)`;
    });
    dark.forEach((el) => el.classList.toggle("is-dark", (parseFloat(el.style.getPropertyValue("--p")) || 0) > parseFloat(el.dataset.darkAt)));
    if (busy) kick();
  }
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  cleanups.push(() => { if (raf) cancelAnimationFrame(raf); raf = 0; });

  if (reduce) {
    scrubs.forEach((s) => s.el.style.setProperty("--p", s.el.hasAttribute("data-reduced-p") ? s.el.getAttribute("data-reduced-p") : "1"));
    wordBlocks.forEach((b) => b.words.forEach((w) => w.style.setProperty("--o", 1)));
    dark.forEach((el) => el.classList.add("is-dark"));
  } else {
    addEventListener("scroll", kick, { passive: true });
    cleanups.push(() => removeEventListener("scroll", kick));
    kick();
  }

  return done;
}
