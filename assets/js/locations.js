/* locations.js — city filter + list for the live kiosk network */
(() => {
  const list = document.querySelector("[data-locs]");
  const pills = document.querySelector("[data-pills]");
  if (!list || !window.QUANTAN) return;
  const L = window.QUANTAN.locations;
  const cities = ["All", ...Array.from(new Set(L.map((l) => l.city)))];
  let active = "All";

  function draw() {
    const rows = L.filter((l) => active === "All" || l.city === active);
    list.innerHTML = rows.map((l, i) => `
      <li class="loc">
        <span class="loc__i">${String(i + 1).padStart(2, "0")}</span>
        <span class="loc__n">${l.name}</span>
        <span class="loc__c">${l.city} · ${l.type}</span>
        <span class="loc__t">${l.model}</span>
        <span class="loc__s">${l.status}</span>
      </li>`).join("");
  }
  pills.innerHTML = cities.map((c) => `<button type="button" aria-pressed="${c === active}">${c}</button>`).join("");
  pills.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    active = b.textContent;
    pills.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    draw();
  });
  draw();
})();
