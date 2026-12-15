import Link from "next/link";
import PageEffects from "@/components/PageEffects";
import AddToCart from "@/components/AddToCart";

export const metadata = {
  title: 'Quantan Store — Spark, Pro & Ultra printing kiosks',
  description: 'Compare Quantan Spark, Pro and Ultra self-service printing kiosks: speed, capacity, running cost, warranty and price.',
};

export default function Page() {
  return (
    <>
      <section className="phead" style={{ paddingBottom: 'clamp(40px,6vw,80px)' }}>
        <div className="container">
          <span className="eyebrow">Quantan store</span>
          <h1 className="h-xl lines" style={{ maxWidth: '12ch' }}>
            <span className="line">
              <span>Pick your</span>
            </span>
            {" "}
            <span className="line">
              <span>
                <em>machine.</em>
              </span>
            </span>
          </h1>
          <p className="lead" data-reveal="up" data-delay=".3">
            Free pan-India delivery, a 1–2 year on-site warranty and lifetime cloud software come with every kiosk.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 'clamp(40px,6vw,90px)' }}>
        <div className="container">
          <div className="pgrid" style={{ marginTop: '0' }}>
            <article className="pcard" data-reveal="left">
              <span className="chip">
                <i></i>
                Fastest ROI
              </span>
              <div className="pcard__img">
                <img src="/assets/images/kiosk-pro.png" alt="Quantan Spark" loading="lazy" />
              </div>
              <h3>Spark</h3>
              <p className="tag">
                High-speed monochrome workhorse for campuses, coaching hubs and courts.
              </p>
              <div className="pcard__price">₹1,39,999</div>
              <div className="pcard__emi">EMI from ₹5,499/mo</div>
              <div className="pcard__acts">
                <AddToCart id="spark" />
                <Link href="/contact" className="btn btn--ghost">Enquire</Link>
              </div>
            </article>
            <article className="pcard pcard--hot" data-reveal="up" data-delay=".1">
              <span className="chip" style={{ background: 'var(--ivory)', color: 'var(--ink)' }}>
                <i></i>
                Most popular
              </span>
              <div className="pcard__img">
                <img src="/assets/images/kiosk-pro.png" alt="Quantan Pro" loading="lazy" />
              </div>
              <h3>Pro</h3>
              <p className="tag">
                The colour &amp; mono flagship for universities, libraries and tech parks.
              </p>
              <div className="pcard__price">₹1,79,999</div>
              <div className="pcard__emi">EMI from ₹6,999/mo</div>
              <div className="pcard__acts">
                <AddToCart id="pro" />
                <Link href="/contact" className="btn btn--ghost">Enquire</Link>
              </div>
            </article>
            <article className="pcard" data-reveal="right" data-delay=".2">
              <span className="chip">
                <i></i>
                Enterprise
              </span>
              <div className="pcard__img">
                <img src="/assets/images/kiosk-pro.png" alt="Quantan Ultra" loading="lazy" />
              </div>
              <h3>Ultra</h3>
              <p className="tag">Dual-engine heavyweight for 2,000+ prints a day on mega-campuses.</p>
              <div className="pcard__price">₹2,49,999</div>
              <div className="pcard__emi">EMI from ₹9,899/mo</div>
              <div className="pcard__acts">
                <AddToCart id="ultra" />
                <Link href="/contact" className="btn btn--ghost">Enquire</Link>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section section--cream">
        <div className="container">
          <span className="eyebrow">Side by side</span>
          <h2 className="h-lg" style={{ marginTop: '22px' }} data-reveal="left">
            Compare the
            {" "}
            <em>specs.</em>
          </h2>
          <div className="table-wrap" data-reveal="up">
            <table className="cmp-table">
              <thead>
                <tr>
                  <th></th>
                  <th>Spark</th>
                  <th>Pro</th>
                  <th>Ultra</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Print engine</th>
                  <td>Industrial mono laser</td>
                  <td>Micro-laser colour + mono</td>
                  <td>Dual parallel engines</td>
                </tr>
                <tr>
                  <th scope="row">Speed</th>
                  <td>38 PPM</td>
                  <td>40 mono / 28 colour PPM</td>
                  <td>55 PPM aggregate</td>
                </tr>
                <tr>
                  <th scope="row">Paper capacity</th>
                  <td>800 sheets</td>
                  <td>1,300 sheets</td>
                  <td>2,500 sheets</td>
                </tr>
                <tr>
                  <th scope="row">Display</th>
                  <td>10.1″ rugged touch</td>
                  <td>12.5″ anti-glare glass</td>
                  <td>15.6″ full HD touch</td>
                </tr>
                <tr>
                  <th scope="row">Print cost / page</th>
                  <td>₹0.48 B/W</td>
                  <td>₹0.52 B/W · ₹0.87 colour</td>
                  <td>₹0.42 B/W · ₹0.78 colour</td>
                </tr>
                <tr>
                  <th scope="row">Connectivity</th>
                  <td>4G dual-SIM, Wi-Fi, LAN</td>
                  <td>5G/4G failover, Wi-Fi 6</td>
                  <td>Dual SIM, Wi-Fi 6E, fibre-ready</td>
                </tr>
                <tr>
                  <th scope="row">Warranty</th>
                  <td>1 year on-site</td>
                  <td>1 year + express parts</td>
                  <td>2 years platinum SLA</td>
                </tr>
                <tr>
                  <th scope="row">Est. monthly net profit</th>
                  <td>₹28,000 – ₹45,000</td>
                  <td>₹45,000 – ₹75,000</td>
                  <td>₹80,000 – ₹1,40,000</td>
                </tr>
                <tr>
                  <th scope="row">Ideal for</th>
                  <td>Hostels, courts, cyber cafés</td>
                  <td>Universities, libraries, metro</td>
                  <td>Mega-campuses, RTOs</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="eyebrow">In the box</span>
          <h2 className="h-lg" style={{ marginTop: '22px', maxWidth: '13ch' }} data-reveal="left">
            Everything to
            {" "}
            <em>start printing.</em>
          </h2>
          <ul className="included">
            <li data-reveal="up">Quantan kiosk with cold-rolled steel chassis</li>
            <li data-reveal="up" data-delay=".05">Pre-installed industrial laser print engine</li>
            <li data-reveal="up" data-delay=".1">Rugged touch display</li>
            <li data-reveal="up">4G LTE IoT gateway with 1-year prepaid data</li>
            <li data-reveal="up" data-delay=".05">1 starter high-yield toner cartridge</li>
            <li data-reveal="up" data-delay=".1">Power cable, anchor bolts &amp; quick-start guide</li>
          </ul>
        </div>
      </section>
      <section className="section section--olive on-dark">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="h-xl" data-reveal="scale">
            Not sure which
            {" "}
            <em>fits?</em>
          </h2>
          <p className="lead" style={{ margin: '28px auto 40px' }}>
            Share your location and daily footfall — we’ll recommend the right model.
          </p>
          <Link href="/contact" className="btn btn--light">
            Get a recommendation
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
