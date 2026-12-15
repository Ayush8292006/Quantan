import PageEffects from "@/components/PageEffects";
import CartView from "@/components/CartView";

export const metadata = {
  title: "Your cart — Quantan",
  description: "Review the Quantan kiosks in your cart before checkout.",
};

export default function Page() {
  return (
    <>
      <section className="phead" style={{ paddingBottom: "clamp(40px,6vw,80px)" }}>
        <div className="container">
          <span className="eyebrow">Your cart</span>
          <h1 className="h-xl lines" style={{ maxWidth: "12ch" }}><span className="line"><span>Review your</span></span> <span className="line"><span><em>order.</em></span></span></h1>
          <p className="lead" data-reveal="up" data-delay=".3">Free pan-India delivery, a 1–2 year on-site warranty and lifetime cloud software come with every kiosk.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "clamp(40px,6vw,90px)" }}>
        <div className="container">
          <CartView />
        </div>
      </section>
      <PageEffects />
    </>
  );
}
