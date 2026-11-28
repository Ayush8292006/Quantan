import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { QrCode, UploadCloud, CreditCard, Printer, CheckCircle2, Shield, ArrowDown } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const STEPS = [
  {
    num: '01',
    title: 'Scan QR Code on Kiosk Display',
    subtitle: 'Zero App Download Required',
    desc: 'Simply point your standard smartphone camera at the dynamic QR displayed on the kiosk screen. It opens an encrypted, private upload session in your mobile browser.',
    badge: 'Step 1 of 4',
    phoneHeader: 'Quantan Web Drop',
    mockupGraphic: 'qr',
  },
  {
    num: '02',
    title: 'Upload Any Document Format',
    subtitle: 'PDF, DOCX, PPT, JPG, PNG',
    desc: 'Select files directly from your phone storage, Google Drive, or WhatsApp. Files transfer peer-to-cloud with military-grade 256-bit TLS encryption.',
    badge: 'Step 2 of 4',
    phoneHeader: 'Upload File',
    mockupGraphic: 'upload',
  },
  {
    num: '03',
    title: 'Configure Copies & Pay via UPI',
    subtitle: 'Transparent Per-Page Rates',
    desc: 'Choose B/W or Laser Colour, single or double-sided. Pay the exact amount with one tap using Google Pay, PhonePe, Paytm, CRED, or any bank UPI handle.',
    badge: 'Step 3 of 4',
    phoneHeader: 'Print Settings & UPI',
    mockupGraphic: 'pay',
  },
  {
    num: '04',
    title: 'Kiosk Prints & Auto-Shreds',
    subtitle: 'Under 45 Seconds Total',
    desc: 'The commercial laser engine dispenses your warm sheets at 40 pages/minute. Once printing finishes, your document is shredded from server RAM within 10 minutes.',
    badge: 'Step 4 of 4',
    phoneHeader: 'Printing in Progress...',
    mockupGraphic: 'collect',
  },
];

export default function HowItWorksSection() {
  const containerRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Track scroll position to update active step
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      // Divide into 4 zones: [0-0.25], [0.25-0.5], [0.5-0.75], [0.75-1]
      let stepIndex = Math.min(3, Math.max(0, Math.floor(latest * 4)));
      setActiveStep(stepIndex);
    });
  }, [scrollYProgress]);

  const cur = STEPS[activeStep];

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative bg-white border-b border-black/10"
    >
      {/* Intro Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <SectionHeading
          badge="Scroll-Driven Journey"
          title="From Phone to Paper in"
          gradientWord="Under 60 Seconds."
          subtitle="Scroll down through the 4 steps to watch the kiosk interface and smartphone sync in real time."
          align="center"
        />

        <div className="flex items-center justify-center gap-2 mt-4 text-xs font-bold text-zinc-400">
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          <span>Scroll down to advance steps</span>
        </div>
      </div>

      {/* Sticky Presentation Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Interactive Step Progression Cards */}
          <div className="lg:col-span-7 space-y-4">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-ink text-white border-black shadow-xl'
                      : 'bg-[#FAFAFA] text-ink border-black/10 hover:border-black/30'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Step Number Tag */}
                    <div
                      className={`w-9 h-9 rounded-xl font-heading font-black text-xs flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-q-orange to-q-pink text-white shadow-sm'
                          : 'bg-zinc-200 text-zinc-700'
                      }`}
                    >
                      {step.num}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={`font-heading font-black text-base sm:text-lg ${isActive ? 'text-white' : 'text-ink'}`}>
                          {step.title}
                        </h3>
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shrink-0 ${
                            isActive
                              ? 'bg-white/15 text-q-cyan'
                              : 'bg-black/5 text-zinc-500'
                          }`}
                        >
                          {step.subtitle}
                        </span>
                      </div>

                      <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${isActive ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Grounded Smartphone & Kiosk Screen Sync */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-[300px] sm:w-[330px] h-[560px] bg-ink rounded-[40px] p-3 shadow-2xl border-4 border-zinc-800 flex flex-col justify-between overflow-hidden">
              
              {/* Dynamic Island Speaker */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-30 flex items-center justify-end px-2">
                <div className="w-2 h-2 rounded-full bg-zinc-800" />
              </div>

              {/* Screen Content Wrapper */}
              <div className="relative w-full h-full bg-white rounded-[32px] overflow-hidden flex flex-col pt-9 pb-5 px-5 justify-between">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-md bg-gradient-to-r from-q-orange to-q-pink text-white text-[10px] font-black flex items-center justify-center">
                      Q
                    </span>
                    <span className="font-heading font-black text-xs text-ink">
                      {cur.phoneHeader}
                    </span>
                  </div>
                  <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Kiosk #PUN-01
                  </span>
                </div>

                {/* Step Mockup Visual */}
                <div className="my-auto py-2 flex flex-col items-center text-center">
                  <AnimatePresence mode="wait">
                    {cur.mockupGraphic === 'qr' && (
                      <motion.div
                        key="qr"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="space-y-3"
                      >
                        <div className="p-4 rounded-2xl bg-zinc-50 border-2 border-black inline-block">
                          <QrCode className="w-28 h-28 text-ink mx-auto" />
                        </div>
                        <p className="text-xs font-bold text-zinc-700">
                          Camera opens instant upload link
                        </p>
                      </motion.div>
                    )}

                    {cur.mockupGraphic === 'upload' && (
                      <motion.div
                        key="upload"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="w-full space-y-2.5"
                      >
                        <div className="border-2 border-dashed border-q-pink rounded-2xl p-5 bg-q-pink/5 flex flex-col items-center">
                          <UploadCloud className="w-10 h-10 text-q-pink" />
                          <p className="mt-2 text-xs font-black text-ink">Select Document</p>
                          <p className="text-[10px] text-zinc-500">Files, WhatsApp, Google Drive</p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-zinc-100 text-left flex items-center justify-between text-xs font-medium">
                          <span className="truncate">Physics_Lab_Manual.pdf</span>
                          <span className="text-emerald-600 font-bold text-[10px]">Ready ✓</span>
                        </div>
                      </motion.div>
                    )}

                    {cur.mockupGraphic === 'pay' && (
                      <motion.div
                        key="pay"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="w-full space-y-3 text-left"
                      >
                        <div className="p-3 rounded-xl bg-mist border border-black/10 space-y-1 text-xs">
                          <div className="flex justify-between font-bold">
                            <span>Copies: 1 (Duplex)</span>
                            <span>B&W Laser</span>
                          </div>
                          <div className="flex justify-between text-zinc-500 text-[11px]">
                            <span>8 pages</span>
                            <span className="font-bold text-ink">₹16.00</span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-center space-y-1">
                          <CreditCard className="w-5 h-5 text-emerald-600 mx-auto" />
                          <p className="text-xs font-black text-emerald-800">Pay ₹16 via Any UPI App</p>
                          <div className="flex justify-center gap-1.5 pt-1">
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-white rounded border border-emerald-200">GPay</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-white rounded border border-emerald-200">PhonePe</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-white rounded border border-emerald-200">Paytm</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {cur.mockupGraphic === 'collect' && (
                      <motion.div
                        key="collect"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="space-y-3"
                      >
                        <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                          <Printer className="w-8 h-8" />
                        </div>
                        <div>
                          <p className="font-heading font-black text-base text-ink">Laser Printing Done!</p>
                          <p className="text-xs text-zinc-500 mt-0.5">Collect sheets from kiosk tray.</p>
                          <p className="text-[10px] text-q-magenta font-bold mt-1.5">🔒 File auto-deleted from cloud</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Step Indicator */}
                <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[10px] text-zinc-400 font-bold uppercase">
                  <span>Step {activeStep + 1} of 4</span>
                  <span className="text-ink">Quantan OS v2.4</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
