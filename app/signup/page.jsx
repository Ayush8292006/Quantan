import { Suspense } from "react";
import PageEffects from "@/components/PageEffects";
import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Create account — Quantan",
  description: "Create a Quantan account to order a self-service printing kiosk.",
};

export default function Page() {
  return (
    <>
      <section className="phead" style={{ paddingBottom: "clamp(40px,6vw,80px)" }}>
        <div className="container">
          <span className="eyebrow">Account</span>
          <h1 className="h-xl lines" style={{ maxWidth: "12ch" }}><span className="line"><span>Create your</span></span> <span className="line"><span><em>account.</em></span></span></h1>
          <p className="lead" data-reveal="up" data-delay=".3">It takes a minute — then you can add a kiosk to your cart and check out.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "clamp(50px,7vw,100px)" }}>
        <div className="container">
          <div className="auth" data-reveal="up">
            <Suspense fallback={null}><AuthForm mode="signup" /></Suspense>
          </div>
        </div>
      </section>
      <PageEffects />
    </>
  );
}
