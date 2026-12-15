import PageEffects from "@/components/PageEffects";
import CheckoutView from "@/components/CheckoutView";

export const metadata = {
  title: "Checkout — Quantan",
  description: "Enter your delivery details and place your Quantan kiosk order.",
};

export default function Page() {
  return (
    <>
      <section className="phead" style={{ paddingBottom: "clamp(40px,6vw,80px)" }}>
        <div className="container">
          <span className="eyebrow">Checkout</span>
          <h1 className="h-xl lines" style={{ maxWidth: "12ch" }}><span className="line"><span>Almost</span></span> <span className="line"><span><em>there.</em></span></span></h1>
          <p className="lead" data-reveal="up" data-delay=".3">Tell us where to deliver. We’ll confirm your order and share payment details — free pan-India delivery.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "clamp(40px,6vw,90px)" }}>
        <div className="container">
          <CheckoutView />
        </div>
      </section>
      <PageEffects />
    </>
  );
}
