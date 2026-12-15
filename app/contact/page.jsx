import PageEffects from "@/components/PageEffects";
import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: 'Contact Quantan — Book a demo or ask a question',
  description: 'Talk to the Quantan team about deploying a kiosk, ordering consumables or booking a technical demo. We reply within 24 hours.',
};

export default function Page() {
  return (
    <>
      <section className="phead" style={{ paddingBottom: 'clamp(40px,6vw,80px)' }}>
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1 className="h-xl lines" style={{ maxWidth: '12ch' }}>
            <span className="line">
              <span>Let’s talk</span>
            </span>
            {" "}
            <span className="line">
              <span>
                <em>printing.</em>
              </span>
            </span>
          </h1>
          <p className="lead" data-reveal="up" data-delay=".3">
            Deploying a kiosk, ordering consumables or booking a technical demo? We reply within 24 hours.
          </p>
        </div>
      </section>
      <section className="section" style={{ paddingTop: 'clamp(50px,7vw,100px)' }}>
        <div className="container cgrid">
          <div className="cinfo" data-reveal="left">
            <a href="https://wa.me/918805270104" target="_blank" rel="noopener">
              <small>WhatsApp · fastest reply</small>
              <b>+91 88052 70104</b>
            </a>
            <a href="tel:+918805270104">
              <small>Call us</small>
              <b>+91 88052 70104</b>
            </a>
            <a href="mailto:contact@quantan.in">
              <small>Email</small>
              <b>contact@quantan.in</b>
            </a>
            <div>
              <small>Company</small>
              <b>
                Quantan Innovations Pvt. Ltd.
                <br />
                Maharashtra, India
              </b>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>
      <PageEffects />
    </>
  );
}
