import Link from "next/link";
import PageEffects from "@/components/PageEffects";
import Roi from "@/components/Roi";

export const metadata = {
  title: 'Partner with Quantan — Turn 3 sq.ft into a profit centre',
  description: 'Own a Quantan self-service printing kiosk. Free delivery, plug-and-play setup, daily bank settlements and 100% of print revenue.',
};

export default function Page() {
  return (
    <>
      <section className="phead">
        <div className="container phead__grid">
          <div>
            <span className="eyebrow">Partner programme</span>
            <h1 className="h-xl lines">
              <span className="line">
                <span>Turn 3 sq.ft</span>
              </span>
              {" "}
              <span className="line">
                <span>
                  into
                  {" "}
                  <em>₹45,000+</em>
                </span>
              </span>
              {" "}
              <span className="line">
                <span>a month.</span>
              </span>
            </h1>
            <p className="lead" data-reveal="up" data-delay=".3">
              An automated, unattended print business. Place a Quantan kiosk in your campus, store or lobby, and keep 100% of every page it prints.
            </p>
            <div className="phead__chips" data-reveal="up" data-delay=".4">
              <span className="chip">
                <i></i>
                Zero franchise fee
              </span>
              <span className="chip">
                <i></i>
                Free pan-India delivery
              </span>
              <span className="chip">
                <i></i>
                EMI from ₹5,499/mo
              </span>
            </div>
          </div>
          <div className="phead__art" data-reveal="right">
            <img src="/assets/images/kiosk-pro.png" alt="Quantan Pro kiosk" data-parallax=".12" />
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">Your first week</span>
          <h2 className="h-lg" style={{ marginTop: '22px', maxWidth: '14ch' }} data-reveal="left">
            From order to
            {" "}
            <em>first payout.</em>
          </h2>
          <div className="journey">
            <article className="jrow" data-reveal="left">
              <div className="jrow__n">01</div>
              <div>
                <h3>Select &amp; reserve</h3>
                <small>2 minutes online</small>
              </div>
              <p>
                Choose Spark, Pro or Ultra and share your delivery pincode. No upfront franchise fee.
              </p>
            </article>
            <article className="jrow" data-reveal="right">
              <div className="jrow__n">02</div>
              <div>
                <h3>Free delivery</h3>
                <small>Dispatched in 48–72 hours</small>
              </div>
              <p>
                Your kiosk arrives fully assembled and quality-tested in a shockproof crate, to your doorstep, anywhere in India.
              </p>
            </article>
            <article className="jrow" data-reveal="left">
              <div className="jrow__n">03</div>
              <div>
                <h3>Plug into 230V</h3>
                <small>No wiring, no setup</small>
              </div>
              <p>
                Place it on 3 sq.ft of floor and switch on. The pre-installed 4G SIM connects to our cloud automatically.
              </p>
            </article>
            <article className="jrow" data-reveal="right">
              <div className="jrow__n">04</div>
              <div>
                <h3>Collect every morning</h3>
                <small>T+1 daily settlement</small>
              </div>
              <p>
                Customers scan and pay by UPI. Revenue lands in your registered bank account every day at 6 AM.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section roi on-dark" data-roi>
        <div className="container">
          <span className="eyebrow">Earnings calculator</span>
          <h2 className="h-lg" style={{ marginTop: '22px', maxWidth: '15ch' }} data-reveal="left">
            See what your corner
            {" "}
            <em>could earn.</em>
          </h2>
          <Roi />
        </div>
      </section>
      <section className="section section--cream">
        <div className="container">
          <span className="eyebrow">Why partners stay</span>
          <h2 className="h-lg" style={{ marginTop: '22px' }} data-reveal="left">
            Everything
            {" "}
            <em>handled.</em>
          </h2>
          <div className="bgrid">
            <div data-reveal="up">
              <span className="ico">1</span>
              <h3>Zero setup cost</h3>
              <p>Arrives assembled. Unbox, plug in and start printing in five minutes.</p>
            </div>
            <div data-reveal="up" data-delay=".1">
              <span className="ico">2</span>
              <h3>24/7 remote monitoring</h3>
              <p>
                Cloud telemetry tracks paper, toner, voltage and network, with WhatsApp alerts.
              </p>
            </div>
            <div data-reveal="up" data-delay=".2">
              <span className="ico">3</span>
              <h3>Set your own prices</h3>
              <p>
                Change per-page rates, even day vs night, from your phone. The kiosk updates live.
              </p>
            </div>
            <div data-reveal="up">
              <span className="ico">4</span>
              <h3>Lifetime cloud software</h3>
              <p>
                Over-the-air updates with new features and payment methods, at no extra cost.
              </p>
            </div>
            <div data-reveal="up" data-delay=".1">
              <span className="ico">5</span>
              <h3>On-site warranty</h3>
              <p>
                One to two years of comprehensive cover, with technician hubs across major cities.
              </p>
            </div>
            <div data-reveal="up" data-delay=".2">
              <span className="ico">6</span>
              <h3>100% of revenue</h3>
              <p>
                No commission on your print income. You keep every rupee after consumables.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section section--ink on-dark">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="h-xl" data-reveal="scale">
            Ready to
            {" "}
            <em>earn?</em>
          </h2>
          <p className="lead" style={{ margin: '28px auto 40px' }}>
            Tell us your location and we’ll recommend the right kiosk and a realistic return.
          </p>
          <Link href="/contact" className="btn btn--light">
            Talk to our team
            {" "}
            <span className="arr">
              <svg viewBox="0 0 12 12">
                <path d="M1 6h10M7 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
          </Link>
        </div>
      </section>
      <PageEffects />
    </>
  );
}
