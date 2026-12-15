/* ui.js — small DOM behaviours that are not React state: hero mouse parallax and
   smooth in-page anchors. (Header, drawer, FAQ, counters, tabs, calculator, forms
   are React components now.) Each init returns a cleanup function. */

export function initHeroParallax() {
  const heroEl = document.querySelector(".hero");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!heroEl || reduce || !matchMedia("(hover:hover)").matches) return () => {};
  let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, dead = false;
  const onMove = (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; };
  addEventListener("mousemove", onMove);
  (function loop() {
    if (dead) return;
    cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
    heroEl.style.setProperty("--mx", cx.toFixed(3)); heroEl.style.setProperty("--my", cy.toFixed(3));
    raf = requestAnimationFrame(loop);
  })();
  return () => { dead = true; cancelAnimationFrame(raf); removeEventListener("mousemove", onMove); };
}

/* smooth scroll to #id with the same 70px offset as the static build */
export function smoothTo(id) {
  const t = document.querySelector(id);
  if (!t) return false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: reduce ? "auto" : "smooth" });
  return true;
}

export function initAnchors() {
  const onClick = (e) => {
    if (e.defaultPrevented) return;
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (id.length < 2) return;
    if (smoothTo(id)) e.preventDefault();
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
