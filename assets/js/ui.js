/* ==========================================================
   ui.js — intro curtain, header, mobile menu, FAQ, counters, anchors
   ========================================================== */
(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----- Intro (home, once per session): wordmark reveal + progress, then lift ----- */
  const curtain = $(".curtain"), root = document.documentElement;
  if (curtain) {
    let seen = false;
    try { seen = sessionStorage.getItem("q-intro") === "1"; } catch (e) {}
    if (seen || reduce) { root.classList.add("no-curtain", "intro-done"); }
    else {
      document.body.style.overflow = "hidden";
      const count = $(".curtain__count", curtain), D = matchMedia("(max-width:900px)").matches ? 1100 : 1700, t0 = performance.now();
      const finish = () => setTimeout(() => {
        curtain.classList.add("is-done"); root.classList.add("intro-done");
        document.body.style.overflow = "";
        try { sessionStorage.setItem("q-intro", "1"); } catch (e) {}
        setTimeout(() => curtain.classList.add("is-gone"), 1300);
      }, 250);
      const step = (now) => {
        const t = Math.min(1, (now - t0) / D), v = 1 - Math.pow(1 - t, 3);
        curtain.style.setProperty("--cp", v.toFixed(4));
        if (count) count.textContent = String(Math.round(v * 100)).padStart(2, "0");
        if (t < 1) requestAnimationFrame(step); else finish();
      };
      requestAnimationFrame(step);
    }
  } else root.classList.add("intro-done");

  /* ----- Hero: soft mouse parallax ----- */
  const heroEl = $(".hero");
  if (heroEl && !reduce && matchMedia("(hover:hover)").matches) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    addEventListener("mousemove", (e) => { tx = e.clientX / innerWidth - 0.5; ty = e.clientY / innerHeight - 0.5; });
    (function loop() {
      cx += (tx - cx) * 0.06; cy += (ty - cy) * 0.06;
      heroEl.style.setProperty("--mx", cx.toFixed(3)); heroEl.style.setProperty("--my", cy.toFixed(3));
      requestAnimationFrame(loop);
    })();
  }

  /* ----- Header: glass on scroll, hide on scroll-down ----- */
  const header = $(".header");
  if (header) {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-stuck", y > 24);
      const down = y > lastY && y > 400;
      header.classList.toggle("is-hidden", down && !document.body.classList.contains("menu-open"));
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ----- Mobile drawer ----- */
  const burger = $(".burger");
  if (burger) {
    burger.addEventListener("click", () => {
      const open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$(".drawer a").forEach((a) => a.addEventListener("click", () => {
      document.body.classList.remove("menu-open"); document.body.style.overflow = "";
    }));
  }

  /* ----- Smooth in-page anchors ----- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const t = $(id);
      if (!t) return;
      e.preventDefault();
      window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 70, behavior: reduce ? "auto" : "smooth" });
    });
  });

  /* ----- Accordion ----- */
  $$(".acc__item").forEach((item) => {
    const q = $(".acc__q", item);
    q.addEventListener("click", () => {
      const open = item.classList.contains("is-open");
      $$(".acc__item.is-open", item.parentElement).forEach((o) => { o.classList.remove("is-open"); $(".acc__q", o).setAttribute("aria-expanded", "false"); });
      if (!open) { item.classList.add("is-open"); q.setAttribute("aria-expanded", "true"); }
    });
  });

  /* ----- Counters ----- */
  const counters = $$("[data-count]");
  const fmt = (n, dec) => n.toLocaleString("en-IN", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  function run(el) {
    const to = parseFloat(el.dataset.count);
    const dec = parseInt(el.dataset.dec || "0", 10);
    const pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (reduce) { el.textContent = pre + fmt(to, dec) + suf; return; }
    const start = performance.now(), dur = 2200;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / dur);
      const e = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      el.textContent = pre + fmt(to * e, dec) + suf;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { run(en.target); io.unobserve(en.target); } }), { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  } else counters.forEach(run);

  /* ----- Footer year ----- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
