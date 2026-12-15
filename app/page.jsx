import Link from "next/link";
import PageEffects from "@/components/PageEffects";
import Curtain from "@/components/Curtain";
import Count from "@/components/Count";
import Faq from "@/components/Faq";
import Models from "@/components/Models";
import Roi from "@/components/Roi";
import Network from "@/components/Network";

const faqs = [
  { q: "Are my uploaded documents safe and private?", a: "Yes. Files are encrypted in transit with 256-bit TLS, decrypted in kiosk memory only to print, and shredded from the kiosk and cloud within 10 minutes. No shopkeeper or stranger can ever view, copy or keep your document." },
  { q: "Which payment methods work, and what if a payment fails?", a: "All major UPI apps and netbanking are supported through a dynamic QR for the exact amount. If your bank debits you but the kiosk drops offline before printing, an automatic refund goes back to your source account within 15 minutes." },
  { q: "What happens if paper runs out or a jam occurs?", a: "Optical sensors pause billing immediately, the location caretaker gets a WhatsApp alert with the exact tray position, and any unprocessed sheets are refunded to your UPI handle." },
  { q: "How do I earn money as a kiosk partner?", a: "You keep 100% of the print revenue and set your own per-page prices from the cloud dashboard. Payments settle to your bank account every morning at 6 AM on a T+1 schedule." },
  { q: "How is the kiosk delivered and installed?", a: "Free doorstep delivery anywhere in India, fully assembled in a shockproof crate. Place it on 3 sq.ft of floor, plug into a 230V socket and switch on — the built-in 4G SIM connects to our cloud automatically." },
  { q: "Is there EMI or leasing?", a: "Yes — 6, 12 and 24-month EMI options starting at ₹5,499 a month for qualified business owners and colleges." },
];


export default function Page() {
  return (
    <>
      <Curtain />
      <section className="hero" data-scrub="pin" aria-label="Introduction">
        <div className="hero__stage">
          <div className="hero__bg"></div>
          <div className="hero__floor"></div>
          <div className="hero__eyebrow">
            <span className="eyebrow">India’s self-service print network</span>
          </div>
          <h1 className="hero__title">
            <span className="hw hw--l">Print</span>
            <span className="hero__gap" aria-hidden="true"></span>
            <span className="hw hw--r">anytime.</span>
          </h1>
          <img className="hero__kiosk" src="/assets/images/kiosk-pro.png" alt="Quantan Pro self-service printing kiosk" width="819" height="1024" fetchPriority="high" />
          <div className="hero__lead">
            <p>
              Upload from your phone, pay by UPI, collect crisp prints in under 45 seconds. No queue. No stranger handling your files.
            </p>
            <div className="btns">
              <a href="#network" className="btn">
                Find a kiosk
                {" "}
                <span className="arr">
                  <svg viewBox="0 0 12 12">
                    <path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </a>
              <Link href="/partner" className="btn btn--ghost">Partner with us</Link>
            </div>
          </div>
          <div className="hero__meta">
            <strong>120+</strong>
            <span>Kiosks live across India</span>
          </div>
          <div className="hero__specs">
            <div className="callout callout--l callout--1">
              <small>01</small>
              <b>256-bit encrypted</b>
              <span>Files are shredded within 10 minutes of printing.</span>
            </div>
            <div className="callout callout--l callout--2">
              <small>02</small>
              <b>Under 45 sec</b>
              <span>From phone scan to a printed sheet in hand.</span>
            </div>
            <div className="callout callout--r callout--3">
              <small>03</small>
              <b>Every UPI app</b>
              <span>GPay, PhonePe, Paytm, BHIM and netbanking.</span>
            </div>
            <div className="callout callout--r callout--4">
              <small>04</small>
              <b>Open 24 / 7</b>
              <span>Unattended, self-service — at any hour.</span>
            </div>
          </div>
          <div className="hero__hint">
            <i></i>
            Scroll
          </div>
        </div>
      </section>
      <div className="ribbon" aria-hidden="true">
        <div className="marquee">
          <div className="marquee__track">
            <span className="marquee__item">
              QR instant upload
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              100% UPI payments
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Auto-delete in 10 minutes
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              24/7 self-service
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Free pan-India delivery
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Up to 2,500 sheets
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Partners keep 100% of revenue
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Made in India
              {" "}
              <i></i>
            </span>
          </div>
          <div className="marquee__track">
            <span className="marquee__item">
              QR instant upload
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              100% UPI payments
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Auto-delete in 10 minutes
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              24/7 self-service
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Free pan-India delivery
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Up to 2,500 sheets
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Partners keep 100% of revenue
              {" "}
              <i></i>
            </span>
            <span className="marquee__item">
              Made in India
              {" "}
              <i></i>
            </span>
          </div>
        </div>
      </div>
      <section className="statement" data-scrub="pin" aria-label="About Quantan">
        <div className="statement__stick">
          <div className="container">
            <p className="eyebrow" style={{ marginBottom: '28px' }}>Why Quantan</p>
            <p className="statement__text words">
              We turned the corner xerox shop into a quiet,
              {" "}
              <em>always-open</em>
              {" "}
              machine — so students print in seconds, and owners
              {" "}
              <em>earn while they sleep.</em>
            </p>
          </div>
          <p className="statement__side">Built, assembled and supported in India by Quantan Innovations.</p>
        </div>
      </section>
      <section className="section compare" id="compare">
        <div className="container">
          <div className="compare__head">
            <h2 className="h-lg lines" style={{ maxWidth: '12ch' }}>
              <span className="line">
                <span>Printing</span>
              </span>
              {" "}
              <span className="line">
                <span>shouldn’t be</span>
              </span>
              {" "}
              <span className="line">
                <span>
                  <em>a chore.</em>
                </span>
              </span>
            </h2>
            <p className="lead" data-reveal="up" data-delay=".2">
              The usual route to a printout is five steps and a lot of waiting. Quantan makes it four taps — and your document never leaves your control.
            </p>
          </div>
          <div className="compare__grid">
            <article className="cmp cmp--old slide-l" data-scrub="enter">
              <span className="eyebrow">The old way</span>
              <h3>
                Queue, hand over,
                {" "}
                <em>hope.</em>
              </h3>
              <ol>
                <li>
                  <span>Find a shop that’s still open</span>
                </li>
                <li>
                  <span>Wait in line behind the rush</span>
                </li>
                <li>
                  <span>Hand your file to a stranger</span>
                </li>
                <li>
                  <span>Pay cash and hunt for change</span>
                </li>
                <li>
                  <span>Collect — maybe after a reprint</span>
                </li>
              </ol>
              <p className="cmp__foot">Closes at 8 PM. Your file stays on their computer.</p>
            </article>
            <article className="cmp cmp--new slide-r" data-scrub="enter">
              <span className="eyebrow" style={{ color: 'var(--lime)' }}>The Quantan way</span>
              <h3>
                Scan, pay,
                {" "}
                <em>collect.</em>
              </h3>
              <ol>
                <li>Scan the QR code on the kiosk</li>
                <li>Upload from your phone</li>
                <li>Pay with any UPI app</li>
                <li>Collect your prints in under 45 seconds</li>
                <li>File is permanently deleted in 10 minutes</li>
              </ol>
              <p className="cmp__foot">Open all night. Nobody ever sees your document.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="how hs" id="how" aria-label="How it works">
        <div className="hs__sticky">
          <div className="hs__track">
            <div className="how__intro">
              <span className="eyebrow">How it works</span>
              <h2 className="h-lg">
                Four taps.
                <br />
                <em>Zero queue.</em>
              </h2>
              <p className="lead">
                Keep scrolling — the whole journey from phone to paper runs left to right.
              </p>
            </div>
            <div className="how__steps">
              <article className="step">
                <div className="step__top">
                  <svg viewBox="0 0 54 54">
                    <rect x="8" y="8" width="14" height="14" rx="2" />
                    <rect x="32" y="8" width="14" height="14" rx="2" />
                    <rect x="8" y="32" width="14" height="14" rx="2" />
                    <path d="M32 32h4v4M46 32v14M32 46h6" />
                  </svg>
                  <span className="step__n">01</span>
                </div>
                <div>
                  <h3>Scan</h3>
                  <p>
                    Point your phone camera at the QR on the kiosk screen. No app, no login, nothing to install.
                  </p>
                </div>
              </article>
              <article className="step">
                <div className="step__top">
                  <svg viewBox="0 0 54 54">
                    <path d="M27 38V12M17 22l10-10 10 10" />
                    <path d="M10 38v6h34v-6" />
                  </svg>
                  <span className="step__n">02</span>
                </div>
                <div>
                  <h3>Upload</h3>
                  <p>
                    Pick your PDF, Word, PPT or image. Choose colour or mono, single or double-sided, and copies.
                  </p>
                </div>
              </article>
              <article className="step">
                <div className="step__top">
                  <svg viewBox="0 0 54 54">
                    <rect x="8" y="14" width="38" height="26" rx="4" />
                    <path d="M8 24h38M16 33h8" />
                  </svg>
                  <span className="step__n">03</span>
                </div>
                <div>
                  <h3>Pay</h3>
                  <p>
                    Pay the exact amount with any UPI app or netbanking. If anything fails, you are refunded automatically.
                  </p>
                </div>
              </article>
              <article className="step">
                <div className="step__top">
                  <svg viewBox="0 0 54 54">
                    <path d="M16 20V9h22v11M16 38H9V20h36v18h-7" />
                    <rect x="16" y="30" width="22" height="15" rx="1" />
                  </svg>
                  <span className="step__n">04</span>
                </div>
                <div>
                  <h3>Collect</h3>
                  <p>
                    Your pages slide out in seconds. The file is shredded from the kiosk and cloud within 10 minutes.
                  </p>
                </div>
              </article>
            </div>
            <div className="how__end">
              <h3 className="h-md">
                Ready to
                {" "}
                <em>try it?</em>
              </h3>
              <a href="#network" className="btn">
                Find a kiosk near you
                {" "}
                <span className="arr">
                  <svg viewBox="0 0 12 12">
                    <path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
          <div className="hs__bar">
            <i></i>
          </div>
        </div>
      </section>
      <section className="section section--choc on-dark grain" aria-label="Quantan in numbers">
        <div className="container">
          <span className="eyebrow">Quantan in numbers</span>
          <h2 className="h-lg" style={{ marginTop: '22px', maxWidth: '14ch' }} data-reveal="left">
            Built to be
            {" "}
            <em>relied on.</em>
          </h2>
          <div className="numbers__grid">
            <div className="num" data-reveal="up">
              <Count to={120} suffix="+" />
              <span>Kiosks live</span>
              <p>Across universities, hostels and print stores.</p>
            </div>
            <div className="num" data-reveal="up" data-delay=".1">
              <Count to={18} suffix="+" />
              <span>Cities covered</span>
              <p>And growing every month.</p>
            </div>
            <div className="num" data-reveal="up" data-delay=".2">
              <Count to={850} suffix="K+" />
              <span>Pages printed</span>
              <p>Lab manuals, theses, certificates and IDs.</p>
            </div>
            <div className="num" data-reveal="up">
              <Count to={99.9} dec={1} suffix="%" />
              <span>System uptime</span>
              <p>Cloud monitoring with 4G auto-failover.</p>
            </div>
            <div className="num" data-reveal="up" data-delay=".1">
              <Count to={45} prefix="<" suffix="s" />
              <span>Average print time</span>
              <p>From phone scan to paper in hand.</p>
            </div>
            <div className="num" data-reveal="up" data-delay=".2">
              <Count to={40} suffix=" PPM" />
              <span>Print speed</span>
              <p>Laser engine ready for the exam-week rush.</p>
            </div>
          </div>
        </div>
      </section>
      <Models />
      <section className="section roi on-dark grain" data-roi id="earn">
        <div className="container">
          <span className="eyebrow">For partners</span>
          <h2 className="h-lg" style={{ marginTop: '22px', maxWidth: '15ch' }} data-reveal="left">
            Own a print kiosk. Keep
            {" "}
            <em>100% of the revenue.</em>
          </h2>
          <Roi>
            <Link href="/partner" className="link-arrow" style={{ marginTop: '22px', alignSelf: 'flex-start' }}>
              See the partner programme
              {" "}
              <svg viewBox="0 0 12 12">
                <path d="M2 10L10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </Link>
          </Roi>
        </div>
      </section>
      <section className="drift" aria-label="Where Quantan fits">
        <div className="container" style={{ marginBottom: '36px' }}>
          <span className="eyebrow">Where you’ll find us</span>
        </div>
        <div className="drift__row" data-drift="-1">
          <span>Engineering campuses</span>
          <span className="it">Girls’ hostels</span>
          <span>Central libraries</span>
          <span className="it">Print shops</span>
          <span>Co-working hubs</span>
          <span className="it">Coaching institutes</span>
          <span>Metro stations</span>
          <span>Engineering campuses</span>
          <span className="it">Girls’ hostels</span>
        </div>
        <div className="drift__row drift__row--2" data-drift="1">
          <span>Courts &amp; RTOs</span>
          <span className="it">Tech parks</span>
          <span>Medical colleges</span>
          <span className="it">Government offices</span>
          <span>Cyber cafés</span>
          <span className="it">Universities</span>
          <span>Courts &amp; RTOs</span>
          <span className="it">Tech parks</span>
          <span>Medical colleges</span>
        </div>
      </section>
      <Network />
      <section className="section section--beige" aria-label="What people say">
        <div className="container">
          <span className="eyebrow">In their words</span>
          <h2 className="h-lg" style={{ marginTop: '22px' }} data-reveal="left">
            Trusted by
            {" "}
            <em>students &amp; shop owners.</em>
          </h2>
          <div className="quotes__grid">
            <figure className="quote quote--big" data-reveal="left" style={{ margin: '0' }}>
              <div>
                <div className="quote__mark">“</div>
                <blockquote>
                  Optimal solution for managing kiosks, their servicing, costs, and tracking — regardless of their location.
                </blockquote>
                <span className="quote__tag">₹42,000 / month net profit from a 3 sq.ft corner</span>
              </div>
              <footer>
                <span className="avatar">PW</span>
                <div>
                  <b>Prashant Wankhede</b>
                  <span>Printer shop owner &amp; partner · Pune</span>
                </div>
              </footer>
            </figure>
            <figure className="quote" data-reveal="right" style={{ margin: '0' }}>
              <div>
                <div className="quote__mark">“</div>
                <blockquote>
                  Printing lab manuals at 11:30 PM used to be impossible. A Quantan kiosk in our hostel lobby is a lifesaver.
                </blockquote>
              </div>
              <footer>
                <span className="avatar">AS</span>
                <div>
                  <b>Ananya Sharma</b>
                  <span>B.Tech final year · MIT-WPU</span>
                </div>
              </footer>
            </figure>
            <figure className="quote" data-reveal="right" data-delay=".12" style={{ margin: '0' }}>
              <div>
                <div className="quote__mark">“</div>
                <blockquote>
                  During submission week our counter had a 40-person line. The kiosk handled 600+ jobs without any staff.
                </blockquote>
              </div>
              <footer>
                <span className="avatar">VS</span>
                <div>
                  <b>Vikramaditya Shinde</b>
                  <span>Campus stationery owner · COEP, Pune</span>
                </div>
              </footer>
            </figure>
          </div>
        </div>
      </section>
      <section className="section" id="faq">
        <div className="container faq__grid">
          <div className="faq__side" data-reveal="left">
            <span className="eyebrow">FAQ</span>
            <h2 className="h-lg" style={{ marginTop: '22px' }}>
              Good
              {" "}
              <em>questions.</em>
            </h2>
            <p className="lead">Can’t find what you’re looking for? Our team replies within 24 hours.</p>
            <Link href="/contact" className="btn btn--ghost">Talk to us</Link>
          </div>
          <Faq items={faqs} />
        </div>
      </section>
      <section className="final" data-scrub="pin" data-dark-at=".42" data-reduced-p="1">
        <div className="final__stick">
          <div className="final__disc"></div>
          <div className="final__in">
            <h2 className="h-xl">
              Print smarter.
              <br />
              <em>Start today.</em>
            </h2>
            <p>Find a kiosk near you, or bring one to your campus, store or lobby.</p>
            <div className="final__btns">
              <Link href="/partner" className="btn btn--light">
                Become a partner
                {" "}
                <span className="arr">
                  <svg viewBox="0 0 12 12">
                    <path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </span>
              </Link>
              <Link href="/contact" className="btn btn--outline-light">Book a demo</Link>
            </div>
          </div>
        </div>
      </section>
      <PageEffects />
    </>
  );
}
