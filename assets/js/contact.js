/* contact.js — form validation (front-end only; hook up to your backend / email service) */
(() => {
  const form = document.querySelector("[data-form]");
  if (!form) return;
  const ok = document.querySelector("[data-form-ok]");
  const set = (name, msg) => { const el = form.querySelector(`[data-err="${name}"]`); if (el) el.textContent = msg || ""; };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    let bad = false;
    ["name", "phone", "email", "message"].forEach((k) => set(k, ""));
    if (!d.name.trim()) { set("name", "Please enter your name"); bad = true; }
    if (!/^[6-9]\d{9}$/.test((d.phone || "").replace(/[\s+-]|^91/g, ""))) { set("phone", "Enter a valid 10-digit mobile number"); bad = true; }
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) { set("email", "Enter a valid email"); bad = true; }
    if (!d.message.trim()) { set("message", "Tell us a little about what you need"); bad = true; }
    if (bad) return;
    form.hidden = true;
    ok.hidden = false;
    ok.scrollIntoView({ behavior: "smooth", block: "center" });
  });
})();
