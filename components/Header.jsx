"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth, useCart } from "@/components/Providers";
import { smoothTo } from "@/lib/ui";

const Arrow = () => (
  <span className="arr"><svg viewBox="0 0 12 12"><path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></span>
);

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { user, ready, logout } = useAuth();
  const { count } = useCart();
  const [stuck, setStuck] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [acct, setAcct] = useState(false);
  const openRef = useRef(false);
  const acctRef = useRef(null);

  /* header: glass on scroll, hide on scroll-down */
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setStuck(y > 24);
      const down = y > lastY && y > 400;
      setHidden(down && !openRef.current);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* mobile drawer */
  useEffect(() => {
    openRef.current = open;
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.classList.remove("menu-open"); };
  }, [open]);

  /* close menus on route change */
  useEffect(() => { setOpen(false); setAcct(false); }, [pathname]);

  /* account dropdown: close on outside click / Escape */
  useEffect(() => {
    if (!acct) return;
    const onDown = (e) => { if (acctRef.current && !acctRef.current.contains(e.target)) setAcct(false); };
    const onKey = (e) => { if (e.key === "Escape") setAcct(false); };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, [acct]);

  /* link click: close drawer; on the home page smooth-scroll to #sections instead of navigating */
  const go = (hash) => (e) => {
    setOpen(false);
    document.body.style.overflow = "";
    if (isHome && hash && smoothTo(hash)) e.preventDefault();
  };
  const cur = (p) => (pathname === p ? "page" : undefined);

  const cta = isHome
    ? { href: "/partner", label: "Own a kiosk" }
    : { href: "/contact", label: "Book a demo" };
  const initial = user ? (user.name.trim()[0] || "U").toUpperCase() : "";

  return (
    <>
      <header className={"header" + (stuck ? " is-stuck" : "") + (hidden ? " is-hidden" : "")}>
        <div className="container header__in">
          <Link href="/" className="logo" aria-label="Quantan home">
            <svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M26 26l8 8" stroke="#59602f" strokeWidth="3.4" strokeLinecap="round" /></svg>
            Quantan
          </Link>
          <nav className="nav" aria-label="Main">
            <Link href="/#how" onClick={go("#how")}>How it works</Link>
            <Link href="/#models" onClick={go("#models")}>Kiosks</Link>
            <Link href="/#network" onClick={go("#network")}>Network</Link>
            <Link href="/partner" aria-current={cur("/partner")}>Partner</Link>
            <Link href="/store" aria-current={cur("/store")}>Store</Link>
            <Link href="/contact" aria-current={cur("/contact")}>Contact</Link>
          </nav>
          <div className="hact">
            <div className="acct" ref={acctRef}>
              {user ? (
                <button type="button" className="hbtn hbtn--user" aria-label="Account menu" aria-expanded={acct} onClick={() => setAcct((v) => !v)}>{initial}</button>
              ) : (
                <Link href="/login" className="hbtn" aria-label="Log in" title="Log in" aria-current={cur("/login") || cur("/signup")}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" /></svg>
                </Link>
              )}
              {user && acct && (
                <div className="acct__menu" role="menu">
                  <div className="acct__who"><b>{user.name}</b><small>{user.email}</small></div>
                  <Link href="/cart" role="menuitem">My cart</Link>
                  <button type="button" role="menuitem" onClick={() => { logout(); setAcct(false); }}>Log out</button>
                </div>
              )}
            </div>
            <Link href="/cart" className="hbtn" aria-label={"Cart" + (count ? `, ${count} item${count > 1 ? "s" : ""}` : "")} title="Cart" aria-current={cur("/cart")}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 8h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3L5 8Z" /><path d="M9 8V7a3 3 0 0 1 6 0v1" /></svg>
              {count > 0 && <span className="hbtn__n">{count > 99 ? "99+" : count}</span>}
            </Link>
            <Link href={cta.href} className="btn">{cta.label} <Arrow /></Link>
          </div>
          <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}><span></span><span></span></button>
        </div>
      </header>
      <div className="drawer">
        <nav>
          {isHome ? (
            <>
              <Link className="big" href="/#how" onClick={go("#how")}>How it works</Link>
              <Link className="big" href="/#models" onClick={go("#models")}>Kiosks</Link>
            </>
          ) : (
            <Link className="big" href="/" onClick={go()}>Home</Link>
          )}
          <Link className="big" href="/partner" onClick={go()}>Partner</Link>
          <Link className="big" href="/store" onClick={go()}>Store</Link>
          <Link className="big" href="/contact" onClick={go()}>Contact</Link>
          <Link className="big" href="/cart" onClick={go()}>Cart{count > 0 ? ` (${count})` : ""}</Link>
          {ready && (user ? (
            <button type="button" className="big drawer__out" onClick={() => { logout(); setOpen(false); }}>Log out</button>
          ) : (
            <Link className="big" href="/login" onClick={go()}>Log in</Link>
          ))}
        </nav>
        <p>+91 88052 70104 · contact@quantan.in</p>
      </div>
    </>
  );
}
