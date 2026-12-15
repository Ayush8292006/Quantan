"use client";
import { useState } from "react";
import Link from "next/link";
import { useAuth, useCart } from "@/components/Providers";
import { placeOrder } from "@/lib/cart";
import { inr } from "@/lib/data";

const Arrow = () => (
  <span className="arr"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span>
);

const STATES = ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal", "Andaman & Nicobar Islands", "Chandigarh", "Dadra & Nagar Haveli and Daman & Diu", "Delhi", "Jammu & Kashmir", "Ladakh", "Lakshadweep", "Puducherry"];

const PAYMENTS = {
  online: { label: "UPI / Netbanking", hint: "We’ll share a secure payment link on WhatsApp or email once your order is confirmed." },
  emi: { label: "EMI — 6, 12 or 24 months", hint: "Our team will walk you through EMI options for qualified business owners and colleges." },
  bank: { label: "Bank transfer (NEFT / RTGS)", hint: "Account details are sent with your order confirmation." },
};

const cleanPhone = (p) => (p || "").replace(/[\s+-]|^91/g, "");

export default function CheckoutView() {
  const { user, ready: authReady } = useAuth();
  const cart = useCart();
  const [errs, setErrs] = useState({});
  const [order, setOrder] = useState(null);
  const [busy, setBusy] = useState(false);

  if (!authReady || !cart.ready) return <div style={{ minHeight: 320 }} aria-busy="true" />;

  /* ---------- order placed ---------- */
  if (order)
    return (
      <div className="cok">
        <span className="eyebrow" style={{ color: "var(--sand)" }}>Order received</span>
        <h2 className="h-md" style={{ marginTop: 14 }}>Thank you — <em>we’ll confirm shortly.</em></h2>
        <div className="cok__id">{order.id}</div>
        <div className="cok__items">
          {order.items.map((i) => <div key={i.id}><span>{i.name} × {i.qty}</span><b>{inr(i.total)}</b></div>)}
          <div><span>Delivery</span><b>Free</b></div>
          <div><span>Total</span><b>{inr(order.total)}</b></div>
        </div>
        <p className="lead" style={{ color: "rgba(251,248,241,.72)", marginTop: 14 }}>
          Payment: {PAYMENTS[order.payment].label}. Our team will contact you on {order.customer.phone} within 24 hours to confirm delivery details. {PAYMENTS[order.payment].hint}
        </p>
        <div className="btns">
          <Link href="/store" className="btn">Back to the store <Arrow /></Link>
          <Link href="/contact" className="btn btn--ghost">Contact us</Link>
        </div>
      </div>
    );

  /* ---------- empty cart ---------- */
  if (!cart.lines.length)
    return (
      <div className="cempty">
        <span className="eyebrow">Checkout</span>
        <h2 className="h-md">Your cart is <em>empty.</em></h2>
        <p>Add a kiosk to your cart before checking out.</p>
        <div className="cempty__btns"><Link href="/store" className="btn">Browse the store <Arrow /></Link></div>
      </div>
    );

  /* ---------- must be logged in ---------- */
  if (!user)
    return (
      <div className="cempty">
        <span className="eyebrow">Checkout</span>
        <h2 className="h-md">Log in to <em>continue.</em></h2>
        <p>Your cart is saved. Log in or create an account to place your order.</p>
        <div className="cempty__btns">
          <Link href="/login?next=%2Fcheckout" className="btn">Log in <Arrow /></Link>
          <Link href="/signup?next=%2Fcheckout" className="btn btn--ghost">Create account</Link>
        </div>
      </div>
    );

  /* ---------- checkout form ---------- */
  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const er = {};
    if (!d.name.trim()) er.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(cleanPhone(d.phone))) er.phone = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) er.email = "Enter a valid email";
    if (!d.address.trim()) er.address = "Enter the delivery address";
    if (!d.city.trim()) er.city = "Enter the city";
    if (!d.state) er.state = "Select the state";
    if (!/^[1-9]\d{5}$/.test(d.pincode.trim())) er.pincode = "Enter a valid 6-digit pincode";
    setErrs(er);
    if (Object.keys(er).length) {
      const first = Object.keys(er)[0];
      document.getElementById("co-" + first)?.focus();
      return;
    }
    setBusy(true);
    const o = placeOrder({
      user,
      items: cart.items,
      customer: { name: d.name.trim(), phone: cleanPhone(d.phone), email: d.email.trim(), org: (d.org || "").trim() },
      address: { line: d.address.trim(), city: d.city.trim(), state: d.state, pincode: d.pincode.trim() },
      payment: d.payment,
      note: (d.note || "").trim(),
    });
    cart.clear();
    setOrder(o);
    setBusy(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="cartgrid">
      <form className="cform" noValidate onSubmit={onSubmit}>
        <h2 className="cform__h">Contact</h2>
        <div className="cform__row">
          <div className="field"><label htmlFor="co-name">Full name</label><input id="co-name" name="name" autoComplete="name" defaultValue={user.name} /><span className="err">{errs.name}</span></div>
          <div className="field"><label htmlFor="co-phone">Mobile</label><input id="co-phone" name="phone" type="tel" autoComplete="tel" placeholder="10-digit number" defaultValue={user.phone} /><span className="err">{errs.phone}</span></div>
        </div>
        <div className="cform__row">
          <div className="field"><label htmlFor="co-email">Email</label><input id="co-email" name="email" type="email" autoComplete="email" defaultValue={user.email} /><span className="err">{errs.email}</span></div>
          <div className="field"><label htmlFor="co-org">College / business (optional)</label><input id="co-org" name="org" autoComplete="organization" placeholder="Where will the kiosk go?" /></div>
        </div>

        <h2 className="cform__h">Delivery address</h2>
        <div className="field"><label htmlFor="co-address">Address</label><input id="co-address" name="address" autoComplete="street-address" placeholder="Building, street, area" /><span className="err">{errs.address}</span></div>
        <div className="cform__row cform__row--3">
          <div className="field"><label htmlFor="co-city">City</label><input id="co-city" name="city" autoComplete="address-level2" /><span className="err">{errs.city}</span></div>
          <div className="field"><label htmlFor="co-state">State</label>
            <select id="co-state" name="state" autoComplete="address-level1" defaultValue=""><option value="" disabled>Select state</option>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
            <span className="err">{errs.state}</span></div>
          <div className="field"><label htmlFor="co-pincode">Pincode</label><input id="co-pincode" name="pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" /><span className="err">{errs.pincode}</span></div>
        </div>
        <div className="field"><label htmlFor="co-note">Delivery notes (optional)</label><textarea id="co-note" name="note" placeholder="Landmark, preferred delivery time, site contact…" style={{ minHeight: 100 }}></textarea></div>

        <h2 className="cform__h">Payment</h2>
        <div className="pay" role="radiogroup" aria-label="Payment method">
          {Object.entries(PAYMENTS).map(([k, p], i) => (
            <label key={k}><input type="radio" name="payment" value={k} defaultChecked={i === 0} /><span><b>{p.label}</b><small>{p.hint}</small></span></label>
          ))}
        </div>

        <button className="btn" type="submit" style={{ justifySelf: "start", marginTop: 8 }} disabled={busy}>Place order <Arrow /></button>
      </form>

      <aside className="csum">
        <span className="eyebrow">Order summary</span>
        <h3 className="h-md">{cart.count} {cart.count === 1 ? "kiosk" : "kiosks"}</h3>
        <div className="csum__lines">
          {cart.lines.map((l) => <div key={l.id}><span>{l.product.name} × {l.qty}</span><b>{inr(l.total)}</b></div>)}
        </div>
        <div className="csum__rows">
          <div><span>Subtotal</span><b>{inr(cart.subtotal)}</b></div>
          <div><span>Delivery</span><b>Free</b></div>
        </div>
        <div className="csum__total"><span>Total</span><b>{inr(cart.subtotal)}</b></div>
        <p className="csum__note">You won’t be charged now — we confirm your order first, then share payment details.</p>
        <Link href="/cart" className="btn btn--ghost">Edit cart</Link>
      </aside>
    </div>
  );
}
