"use client";
import { useEffect, useRef, useState } from "react";

/* contact form — validation is front-end only (same as the static build);
   hook it up to your backend / email service in onSubmit. */
export default function ContactForm() {
  const [errs, setErrs] = useState({});
  const [sent, setSent] = useState(false);
  const okRef = useRef(null);

  useEffect(() => {
    if (sent && okRef.current) okRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [sent]);

  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const er = {};
    if (!d.name.trim()) er.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test((d.phone || "").replace(/[\s+-]|^91/g, ""))) er.phone = "Enter a valid 10-digit mobile number";
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) er.email = "Enter a valid email";
    if (!d.message.trim()) er.message = "Tell us a little about what you need";
    setErrs(er);
    if (Object.keys(er).length) return;
    setSent(true);
  };

  return (
    <div data-reveal="right" data-delay=".1">
      {!sent ? (
        <form className="cform" data-form noValidate onSubmit={onSubmit}>
          <div className="cform__row">
            <div className="field"><label htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" placeholder="Your name" /><span className="err">{errs.name}</span></div>
            <div className="field"><label htmlFor="phone">Mobile</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="10-digit number" /><span className="err">{errs.phone}</span></div>
          </div>
          <div className="field"><label htmlFor="email">Email (optional)</label><input id="email" name="email" type="email" autoComplete="email" placeholder="name@college.edu" /><span className="err">{errs.email}</span></div>
          <div className="field"><label htmlFor="type">I’m interested in</label>
            <select id="type" name="type"><option>Buying a kiosk</option><option>Placing a kiosk on my campus</option><option>Consumables &amp; service</option><option>Technical demo</option><option>Something else</option></select></div>
          <div className="field"><label htmlFor="message">Message</label><textarea id="message" name="message" placeholder="Tell us about your location and daily footfall"></textarea><span className="err">{errs.message}</span></div>
          <button className="btn" type="submit" style={{ justifySelf: "start" }}>Send message <span className="arr"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span></button>
        </form>
      ) : (
        <div className="cok" data-form-ok ref={okRef}>
          <span className="eyebrow" style={{ color: "var(--sand)" }}>Message received</span>
          <h3 className="h-md">Thank you — <em>we’ll be in touch.</em></h3>
          <p className="lead" style={{ color: "rgba(251,248,241,.72)" }}>Our team will reply within 24 hours. For anything urgent, message us on WhatsApp.</p>
        </div>
      )}
    </div>
  );
}
