import { Suspense } from "react";
import PageEffects from "@/components/PageEffects";
import AuthForm from "@/components/AuthForm";

export const metadata = {
  title: "Log in — Quantan",
  description: "Log in to your Quantan account to check out and order your printing kiosk.",
};

export default function Page() {
  return (
    <>
      <section className="phead" style={{ paddingBottom: "clamp(40px,6vw,80px)" }}>
        <div className="container">
          <span className="eyebrow">Account</span>
          <h1 className="h-xl lines" style={{ maxWidth: "12ch" }}><span className="line"><span>Welcome</span></span> <span className="line"><span><em>back.</em></span></span></h1>
          <p className="lead" data-reveal="up" data-delay=".3">Log in to check out and order your Quantan kiosk.</p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: "clamp(50px,7vw,100px)" }}>
        <div className="container">
          <div className="auth" data-reveal="up">
            <Suspense fallback={null}><AuthForm mode="login" /></Suspense>
          </div>
        </div>
      </section>
      <PageEffects />
    </>
  );
}
