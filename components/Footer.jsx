import Link from "next/link";
import Year from "@/components/Year";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link href="/" className="logo"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="14" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M26 26l8 8" stroke="#8c935d" strokeWidth="3.4" strokeLinecap="round" /></svg>Quantan</Link>
            <p>Self-service printing kiosks that are open when you need them. Made in India.</p>
          </div>
          <div><h4>Explore</h4><ul><li><Link href="/#how">How it works</Link></li><li><Link href="/#models">Kiosks</Link></li><li><Link href="/#network">Find a kiosk</Link></li><li><Link href="/#faq">FAQ</Link></li></ul></div>
          <div><h4>Company</h4><ul><li><Link href="/partner">Partner programme</Link></li><li><Link href="/store">Quantan store</Link></li><li><Link href="/contact">Contact</Link></li><li><Link href="/cart">Cart</Link></li><li><Link href="/login">Log in / Sign up</Link></li></ul></div>
          <div><h4>Get in touch</h4><ul><li><a href="tel:+918805270104">+91 88052 70104</a></li><li><a href="mailto:contact@quantan.in">contact@quantan.in</a></li><li>Quantan Innovations Pvt. Ltd.<br />Maharashtra, India</li></ul></div>
        </div>
      </div>
      <div className="footer__giant" aria-hidden="true">Quantan</div>
      <div className="footer__base"><div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap", width: "100%" }}><span>© <Year /> Quantan Innovations Pvt. Ltd. All rights reserved.</span><span>Scan · Pay · Collect</span></div></div>
    </footer>
  );
}
