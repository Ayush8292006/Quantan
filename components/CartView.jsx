"use client";
import Link from "next/link";
import { useCart } from "@/components/Providers";
import { inr } from "@/lib/data";

const Arrow = () => (
  <span className="arr"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span>
);

export default function CartView() {
  const { ready, lines, subtotal, count, setQty, remove } = useCart();

  if (!ready) return <div style={{ minHeight: 320 }} aria-busy="true" />;

  if (!lines.length)
    return (
      <div className="cempty">
        <span className="eyebrow">Your cart</span>
        <h2 className="h-md">Nothing here <em>yet.</em></h2>
        <p>Pick a Spark, Pro or Ultra kiosk and it will show up here.</p>
        <div className="cempty__btns">
          <Link href="/store" className="btn">Browse the store <Arrow /></Link>
          <Link href="/contact" className="btn btn--ghost">Ask us first</Link>
        </div>
      </div>
    );

  return (
    <div className="cartgrid">
      <div>
        {lines.map((l) => (
          <article className="citem" key={l.id}>
            <Link href="/store" className="citem__img" data-model={l.id} aria-label={l.product.name}>
              <img src="/assets/images/kiosk-pro.png" alt={l.product.name} loading="lazy" />
            </Link>
            <div>
              <h3>{l.product.short}</h3>
              <small>{l.product.tagline}</small>
              <small>{inr(l.unit)} each · EMI from {l.product.emi}</small>
              <div className="qty" role="group" aria-label={`Quantity for ${l.product.name}`}>
                <button type="button" onClick={() => setQty(l.id, l.qty - 1)} aria-label="Decrease quantity">−</button>
                <output aria-live="polite">{l.qty}</output>
                <button type="button" onClick={() => setQty(l.id, l.qty + 1)} aria-label="Increase quantity">+</button>
              </div>
            </div>
            <div className="citem__side">
              <div className="citem__price">{inr(l.total)}</div>
              <button type="button" className="citem__rm" onClick={() => remove(l.id)}>Remove</button>
            </div>
          </article>
        ))}
        <div className="cart__more"><Link href="/store" className="btn btn--ghost">Keep shopping</Link></div>
      </div>

      <aside className="csum">
        <span className="eyebrow">Order summary</span>
        <h3 className="h-md">{count} {count === 1 ? "kiosk" : "kiosks"}</h3>
        <div className="csum__lines">
          {lines.map((l) => <div key={l.id}><span>{l.product.name} × {l.qty}</span><b>{inr(l.total)}</b></div>)}
        </div>
        <div className="csum__rows">
          <div><span>Subtotal</span><b>{inr(subtotal)}</b></div>
          <div><span>Delivery</span><b>Free</b></div>
        </div>
        <div className="csum__total"><span>Total</span><b>{inr(subtotal)}</b></div>
        <p className="csum__note">Free pan-India delivery on every kiosk. Choose UPI / netbanking, EMI or bank transfer at checkout.</p>
        <Link href="/checkout" className="btn">Proceed to checkout <Arrow /></Link>
      </aside>
    </div>
  );
}
