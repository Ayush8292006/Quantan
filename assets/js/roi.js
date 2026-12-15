/* roi.js — partner earnings calculator */
(() => {
  const root = document.querySelector("[data-roi]");
  if (!root || !window.QUANTAN) return;
  const M = window.QUANTAN.machines;
  const $ = (s) => root.querySelector(s);
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

  const state = { model: "pro" };
  const inputs = { prints: $("#roi-prints"), color: $("#roi-color"), bw: $("#roi-bw"), clr: $("#roi-clr") };

  function paintRange(el) {
    const pct = ((el.value - el.min) / (el.max - el.min)) * 100;
    el.style.setProperty("--fill", pct + "%");
  }

  function calc() {
    const cfg = M[state.model];
    const days = 30;
    const total = +inputs.prints.value * days;
    const colorShare = state.model === "spark" ? 0 : +inputs.color.value / 100;
    const colorPages = Math.round(total * colorShare);
    const bwPages = total - colorPages;
    const revenue = bwPages * +inputs.bw.value + colorPages * +inputs.clr.value;
    const consumables = bwPages * cfg.bw + colorPages * cfg.color;
    const power = 120;
    const net = Math.max(0, revenue - consumables - power);
    const payback = net > 0 ? cfg.price / net : 0;

    $("[data-o-net]").textContent = inr(net);
    $("[data-o-rev]").textContent = inr(revenue);
    $("[data-o-cost]").textContent = inr(consumables + power);
    $("[data-o-year]").textContent = inr(net * 12);
    $("[data-o-pay]").textContent = payback ? payback.toFixed(1) + " months" : "—";
    $("[data-v-prints]").textContent = (+inputs.prints.value).toLocaleString("en-IN");
    $("[data-v-color]").textContent = state.model === "spark" ? "n/a" : inputs.color.value + "%";
    $("[data-v-bw]").textContent = "₹" + (+inputs.bw.value).toFixed(1);
    $("[data-v-clr]").textContent = "₹" + (+inputs.clr.value).toFixed(0);
    $("[data-color-wrap]").style.opacity = state.model === "spark" ? ".35" : "1";
    Object.values(inputs).forEach(paintRange);
  }

  Object.values(inputs).forEach((i) => i.addEventListener("input", calc));
  root.querySelectorAll("[data-model]").forEach((b) => b.addEventListener("click", () => {
    state.model = b.dataset.model;
    root.querySelectorAll("[data-model]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    calc();
  }));
  calc();
})();
