"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/components/Providers";

const Arrow = () => (
  <span className="arr"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span>
);

/* only allow same-site relative redirects */
const safeNext = (n) => (n && /^\/(?!\/)[^\\]*$/.test(n) ? n : "/");

function PasswordField({ id, name, label, autoComplete, placeholder, error }) {
  const [show, setShow] = useState(false);
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="pw">
        <input id={id} name={name} type={show ? "text" : "password"} autoComplete={autoComplete} placeholder={placeholder} />
        <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>{show ? "Hide" : "Show"}</button>
      </div>
      <span className="err">{error}</span>
    </div>
  );
}

/* mode = "login" | "signup" */
export default function AuthForm({ mode }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const next = safeNext(useSearchParams().get("next"));
  const { user, ready, login, signup } = useAuth();
  const [errs, setErrs] = useState({});
  const [formErr, setFormErr] = useState("");
  const [busy, setBusy] = useState(false);

  /* already signed in (or just signed in) -> continue where the visitor was going */
  useEffect(() => { if (ready && user) router.replace(next); }, [ready, user, next, router]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const er = {};
    if (isSignup && !d.name.trim()) er.name = "Please enter your name";
    if (isSignup && !/^[6-9]\d{9}$/.test((d.phone || "").replace(/[\s+-]|^91/g, ""))) er.phone = "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) er.email = "Enter a valid email";
    if (!d.password) er.password = isSignup ? "Choose a password" : "Enter your password";
    else if (isSignup && d.password.length < 8) er.password = "Use at least 8 characters";
    if (isSignup && d.password && d.confirm !== d.password) er.confirm = "Passwords do not match";
    setErrs(er); setFormErr("");
    if (Object.keys(er).length) return;

    setBusy(true);
    try {
      const r = isSignup
        ? await signup({ name: d.name, phone: d.phone.replace(/[\s+-]|^91/g, ""), email: d.email, password: d.password })
        : await login({ email: d.email, password: d.password });
      if (!r.ok) { if (r.field) setErrs({ [r.field]: r.error }); else setFormErr(r.error); }
    } catch (err) {
      setFormErr(err.message || "Something went wrong. Please try again.");
    }
    setBusy(false);
  };

  const q = next !== "/" ? "?next=" + encodeURIComponent(next) : "";
  return (
    <>
      <form className="cform" noValidate onSubmit={onSubmit}>
        {isSignup && (
          <div className="cform__row">
            <div className="field"><label htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" placeholder="Your name" /><span className="err">{errs.name}</span></div>
            <div className="field"><label htmlFor="phone">Mobile</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="10-digit number" /><span className="err">{errs.phone}</span></div>
          </div>
        )}
        <div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" placeholder="name@college.edu" /><span className="err">{errs.email}</span></div>
        {isSignup ? (
          <div className="cform__row">
            <PasswordField id="password" name="password" label="Password" autoComplete="new-password" placeholder="At least 8 characters" error={errs.password} />
            <PasswordField id="confirm" name="confirm" label="Confirm password" autoComplete="new-password" placeholder="Repeat password" error={errs.confirm} />
          </div>
        ) : (
          <PasswordField id="password" name="password" label="Password" autoComplete="current-password" placeholder="Your password" error={errs.password} />
        )}
        {formErr && <div className="form-err" role="alert">{formErr}</div>}
        <button className="btn" type="submit" style={{ justifySelf: "start" }} disabled={busy}>
          {busy ? "Please wait…" : isSignup ? "Create account" : "Log in"} <Arrow />
        </button>
      </form>
      <p className="auth__alt">
        {isSignup ? <>Already have an account? <Link href={"/login" + q}>Log in</Link></> : <>New to Quantan? <Link href={"/signup" + q}>Create an account</Link></>}
      </p>
    </>
  );
}
