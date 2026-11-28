import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  DollarSign,
  Laptop,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Truck,
  HelpCircle,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import EarnWithQuantanSection from '../sections/EarnWithQuantanSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import GradientButton from '../components/GradientButton';

const PARTNER_STEPS = [
  {
    step: '01',
    title: 'Select Model & Reserve',
    subtitle: 'Takes 2 Minutes Online',
    desc: 'Choose between Spark (B&W), Pro (Colour), or Ultra (Dual Engine). Submit your delivery pincode without any upfront franchise fees.',
  },
  {
    step: '02',
    title: 'Free Pan-India Delivery',
    subtitle: 'Dispatched in 48-72 Hours',
    desc: 'The machine arrives fully assembled and quality tested in an industrial crate. Our logistics partner brings it straight to your doorstep.',
  },
  {
    step: '03',
    title: 'Plug Into 230V Socket',
    subtitle: 'Zero Wiring or Complex Setup',
    desc: 'Position the kiosk in 3 sq.ft of floor space. Plug into any normal wall outlet. Pre-installed 4G SIM connects to our cloud automatically.',
  },
  {
    step: '04',
    title: 'Collect 100% Revenue',
    subtitle: 'T+1 Daily Bank Settlements',
    desc: 'Students & customers scan and pay UPI directly. 100% of print payments transfer directly to your registered bank account every morning at 6 AM.',
  },
];

export default function PartnerPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-800 border border-emerald-300 mb-4"
        >
          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
          <span>Automated Passive Hardware Business</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading font-black text-4xl sm:text-6xl text-ink tracking-tight"
        >
          Turn 3 Sq.Ft of Space into <br className="hidden sm:inline" />
          <span className="text-gradient">₹45,000+ /Month Net Profit.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed"
        >
          Zero franchise royalty. Zero revenue cut. Zero counter staff required. Deploy India's smartest self-service printing ATM in your campus, hostel, or shop.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <Link to="/store">
            <GradientButton variant="primary" size="lg" icon={ArrowRight}>
              View Models & Pricing
            </GradientButton>
          </Link>

          <a
            href="https://wa.me/918805270104?text=Hello%20Quantan%20team,%20I%20am%20interested%20in%20a%20partner%20kiosk%20franchise."
            target="_blank"
            rel="noopener noreferrer"
          >
            <GradientButton variant="secondary" size="lg" icon={MessageSquare}>
              Speak with Partner Specialist
            </GradientButton>
          </a>
        </motion.div>
      </section>

      {/* 2. Partner Economics Breakdown (3-column cards) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          <div className="w-[85vw] sm:w-[320px] md:w-auto shrink-0 snap-center p-6 sm:p-8 rounded-3xl bg-mist border-2 border-black space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-q-orange">High Margins</span>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-ink">
              ₹0.62 Cost vs ₹3-5 Retail
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Paper and toner cost just ₹0.62 per B/W sheet. At typical campus rates of ₹3 to ₹4, you earn an 80%+ gross margin on every single printed document.
            </p>
          </div>

          <div className="w-[85vw] sm:w-[320px] md:w-auto shrink-0 snap-center p-6 sm:p-8 rounded-3xl bg-ink text-white border-2 border-black space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-q-cyan">No Staff Hassle</span>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
              Zero Employee Payroll
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Traditional print shops lose 30-40% of their revenue to operator salaries and misprints. Quantan runs completely autonomous 24 hours a day, 7 days a week.
            </p>
          </div>

          <div className="w-[85vw] sm:w-[320px] md:w-auto shrink-0 snap-center p-6 sm:p-8 rounded-3xl bg-mist border-2 border-black space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-q-pink">Fast Breakeven</span>
            <h3 className="font-heading font-black text-xl sm:text-2xl text-ink">
              3 to 5 Months Payback
            </h3>
            <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
              Unlike heavy franchise models that take 3 years to recover capital, an average Quantan partner kiosk pays for its entire machine cost within 100-140 days.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Deep-Dive Cloud Dashboard Tour */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-[#0B1B3A] text-white rounded-3xl border-2 border-white/20 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-q-pink/15 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold uppercase tracking-wider text-q-cyan px-3 py-1 rounded-full bg-white/10">
                Remote Fleet Control
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-white">
                Run Your Kiosks from Anywhere via Smartphone.
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Whether you own 1 kiosk in your college or 15 kiosks across different campuses, your Quantan Cloud Portal provides real-time telemetry, paper alerts, and automated revenue transfers.
              </p>

              <div className="space-y-3 pt-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Real-time paper and toner level sensors with WhatsApp alerts</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Dynamic per-page pricing (set different rates for peak hours & late night)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Automated reverse UPI refunds for any interrupted print jobs</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Download GST tax invoices and daily financial ledger reports</span>
                </div>
              </div>
            </div>

            {/* Dashboard Visual Mockup */}
            <div className="lg:col-span-6 bg-white/5 border border-white/15 rounded-2xl p-6 backdrop-blur-md space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-white/10 text-xs">
                <span className="font-bold text-white flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-q-cyan" />
                  <span>Quantan Cloud Console</span>
                </span>
                <span className="text-emerald-400 font-mono font-bold">● Network Sync OK</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-left">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-zinc-400 uppercase font-bold">Today's Revenue</span>
                  <p className="font-heading font-black text-2xl text-emerald-400 mt-1">₹3,420</p>
                  <span className="text-[10px] text-zinc-400">894 pages printed</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-zinc-400 uppercase font-bold">This Month Profit</span>
                  <p className="font-heading font-black text-2xl text-white mt-1">₹58,190</p>
                  <span className="text-[10px] text-emerald-400">+18% vs last month</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs">
                <div className="flex justify-between font-bold">
                  <span>Tray A (A4 75 GSM):</span>
                  <span className="text-q-cyan">84% (920 sheets remaining)</span>
                </div>
                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="w-[84%] h-full bg-q-cyan rounded-full" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Full ROI Calculator Section Reused */}
      <EarnWithQuantanSection />

      {/* 5. 4-Step Partner Onboarding Timeline */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Effortless Onboarding"
          title="From Booking to First Print in"
          gradientWord="Under 5 Days."
          subtitle="We have perfected the entire installation and logistics chain so you never have to worry about hardware assembly."
          align="center"
          className="mb-16"
        />

        <div className="flex md:grid md:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          {PARTNER_STEPS.map((item, idx) => (
            <div
              key={idx}
              className="w-[80vw] sm:w-[280px] md:w-auto shrink-0 snap-center p-6 rounded-3xl bg-mist border-2 border-black flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-ink text-white font-heading font-black text-sm flex items-center justify-center mb-4">
                  {item.step}
                </div>
                <h3 className="font-heading font-black text-lg text-ink">
                  {item.title}
                </h3>
                <p className="text-xs font-bold text-q-pink mt-0.5">
                  {item.subtitle}
                </p>
                <p className="text-xs text-zinc-600 mt-2 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link to="/store">
            <button className="px-8 py-4 rounded-2xl bg-ink hover:bg-black text-white font-heading font-black text-sm shadow-xl inline-flex items-center gap-2 transition-all hover:scale-105">
              <span>Order Machine in Store</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </Link>
        </div>
      </section>

      {/* 6. Partner Testimonials */}
      <TestimonialsSection />

    </div>
  );
}
