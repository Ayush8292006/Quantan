/* models.js — tabbed product showcase (Spark / Pro / Ultra) */
(() => {
  const wrap = document.querySelector("[data-models]");
  if (!wrap || !window.QUANTAN) return;
  const P = window.QUANTAN.products;
  const $ = (s) => wrap.querySelector(s);
  const tabs = Array.from(wrap.querySelectorAll("[role=tab]"));
  const swaps = Array.from(wrap.querySelectorAll(".swap"));

  function render(key) {
    const p = P[key];
    $("[data-m-badge]").textContent = p.badge;
    $("[data-m-price]").textContent = p.price;
    $("[data-m-emi]").textContent = "EMI from " + p.emi;
    $("[data-m-name]").innerHTML = p.name.replace("Quantan ", "Quantan <em>") + "</em>";
    $("[data-m-tag]").textContent = p.tagline + " " + p.desc;
    $("[data-m-specs]").innerHTML = p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("[data-m-feats]").innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
    $("[data-m-visual]").dataset.model = key;
  }

  tabs.forEach((t) => t.addEventListener("click", () => {
    if (t.getAttribute("aria-selected") === "true") return;
    tabs.forEach((x) => x.setAttribute("aria-selected", x === t));
    swaps.forEach((s) => s.classList.add("is-out"));
    setTimeout(() => { render(t.dataset.key); swaps.forEach((s) => s.classList.remove("is-out")); }, 320);
  }));
  render("pro");
})();
