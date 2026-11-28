import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, UploadCloud, CreditCard, Printer, CheckCircle2, ChevronRight, Smartphone } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const STEPS = [
  {
    num: '01',
    title: 'Scan QR on Kiosk Screen',
    subtitle: 'No App Download Required',
    desc: 'Simply point your smartphone camera at the dynamic QR displayed on the kiosk screen. It opens an instant, private web portal.',
    phoneHeader: 'Quantan Web Drop',
    mockupGraphic: 'qr',
  },
  {
    num: '02',
    title: 'Upload Your Document',
    subtitle: 'PDF, Word, PPT or Gallery Photos',
    desc: 'Select files directly from your phone storage, Google Drive, WhatsApp received media, or snap a direct document photo.',
    phoneHeader: 'Upload File',
    mockupGraphic: 'upload',
  },
  {
    num: '03',
    title: 'Select Copies & Pay UPI',
    subtitle: 'Transparent Per-Page Billing',
    desc: 'Choose B/W or Laser Colour, single or double-sided copies. Pay the exact amount with one tap using GPay, PhonePe, Paytm or UPI ID.',
    phoneHeader: 'Print Settings & UPI',
    mockupGraphic: 'pay',
  },
  {
    num: '04',
    title: 'Kiosk Prints & Collect',
    subtitle: 'Under 45 Seconds Total',
    desc: 'The kiosk laser engine prints your sheets at 40 pages/minute. Pick up your warm documents from the front tray. Files auto-delete instantly.',
    phoneHeader: 'Printing in Progress...',
    mockupGraphic: 'collect',
  },
];

export default function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);

  // Auto-advance step every 4.5 seconds if user isn't clicking
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const cur = STEPS[activeStep];

  return (
    <section id="how-it-works" className="py-20 md:py-28 bg-white border-b border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="4 Simple Steps"
          title="How India's Print ATM"
          gradientWord="Works in 60s."
          subtitle="No software downloads. No logins. No waiting behind anyone. Just walk up to the machine with your smartphone."
          align="center"
          className="mb-16"
        />

        {/* The Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Step Progress Rail & Accordion Tabs */}
          <div className="lg:col-span-6 space-y-4">
            {STEPS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <div
                  key={step.num}
                  onClick={() => setActiveStep(idx)}
                  className={`p-5 sm:p-6 rounded-3xl border-2 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-ink text-white border-black shadow-xl scale-[1.02]'
                      : 'bg-mist/60 text-ink border-black/5 hover:border-black/20 hover:bg-mist'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Number Badge */}
                    <div
                      className={`w-10 h-10 rounded-2xl font-black text-sm flex items-center justify-center shrink-0 transition-colors ${
                        isActive
                          ? 'bg-gradient-to-r from-q-orange via-q-pink to-q-purple text-white shadow-md'
                          : 'bg-zinc-200 text-zinc-700'
                      }`}
                    >
                      {step.num}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-heading font-black text-lg sm:text-xl ${isActive ? 'text-white' : 'text-ink'}`}>
                          {step.title}
                        </h3>
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            isActive
                              ? 'bg-white/10 text-q-cyan border border-white/20'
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

          {/* Right: 3D-Tilted Phone Mockup + Kiosk Screen Preview */}
          <div className="lg:col-span-6 flex justify-center items-center relative">
            {/* Ambient Background Gradient Halo */}
            <div className="absolute w-72 h-72 bg-gradient-to-tr from-q-cyan/20 via-q-pink/20 to-q-purple/20 rounded-full blur-3xl pointer-events-none" />

            {/* Phone Mockup Frame */}
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, scale: 0.96, rotateY: -6 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-[300px] sm:w-[340px] h-[580px] bg-ink rounded-[44px] p-3 shadow-2xl border-4 border-zinc-800 flex flex-col justify-between overflow-hidden"
              style={{
                boxShadow: '0 25px 60px -15px rgba(11, 27, 58, 0.35), 0 0 0 2px #0A0A0A',
              }}
            >
              {/* Phone Dynamic Island / Speaker */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-800 ml-auto mr-2" />
              </div>

              {/* Screen Content Wrapper */}
              <div className="relative w-full h-full bg-white rounded-[34px] overflow-hidden flex flex-col pt-10 pb-6 px-5 justify-between">
                
                {/* App Header */}
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-r from-q-orange to-q-pink flex items-center justify-center text-white text-[10px] font-black">
                      Q
                    </div>
                    <span className="font-heading font-black text-xs text-ink">
                      {cur.phoneHeader}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                    Kiosk #COEP-01
                  </span>
                </div>

                {/* Step Mockup Visual */}
                <div className="my-auto py-4 flex flex-col items-center text-center">
                  <AnimatePresence mode="wait">
                    {cur.mockupGraphic === 'qr' && (
                      <motion.div
                        key="qr"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        className="space-y-4"
                      >
                        <div className="relative p-4 rounded-3xl bg-mist border-2 border-black inline-block">
                          <QrCode className="w-32 h-32 text-ink mx-auto" />
                          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-q-pink/20 to-transparent animate-pulse-subtle pointer-events-none rounded-3xl" />
                        </div>
                        <p className="text-xs font-bold text-zinc-700">
                          Scan with Google Lens, Paytm or Camera
                        </p>
                      </motion.div>
                    )}

                    {cur.mockupGraphic === 'upload' && (
                      <motion.div
                        key="upload"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="w-full space-y-3"
                      >
                        <div className="border-2 border-dashed border-q-pink rounded-3xl p-6 bg-q-pink/5 flex flex-col items-center">
                          <UploadCloud className="w-12 h-12 text-q-pink animate-bounce" />
                          <p className="mt-2 text-xs font-black text-ink">Tap to Select File</p>
                          <p className="text-[10px] text-zinc-500">PDF, DOCX, JPG up to 100MB</p>
                        </div>
                        <div className="p-2.5 rounded-xl bg-zinc-100 text-left flex items-center justify-between text-xs font-medium">
                          <span className="truncate">Thesis_Final_Draft.pdf</span>
                          <span className="text-emerald-600 font-bold text-[10px]">Ready ✓</span>
                        </div>
                      </motion.div>
                    )}

                    {cur.mockupGraphic === 'pay' && (
                      <motion.div
                        key="pay"
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="w-full space-y-3 text-left"
                      >
                        <div className="p-3 rounded-2xl bg-mist border border-black/10 space-y-1.5 text-xs">
                          <div className="flex justify-between font-bold">
                            <span>Copies: 2 (Double-sided)</span>
                            <span>B&W Laser</span>
                          </div>
                          <div className="flex justify-between text-zinc-500 text-[11px]">
                            <span>12 pages total</span>
                            <span className="font-bold text-ink">₹24.00</span>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-center space-y-1.5">
                          <CreditCard className="w-6 h-6 text-emerald-600 mx-auto" />
                          <p className="text-xs font-black text-emerald-800">Pay ₹24 via UPI</p>
                          <div className="flex justify-center gap-2 pt-1">
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-white rounded shadow-sm text-zinc-600">GPay</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-white rounded shadow-sm text-zinc-600">PhonePe</span>
                            <span className="text-[9px] font-bold px-2 py-0.5 bg-white rounded shadow-sm text-zinc-600">Paytm</span>
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {cur.mockupGraphic === 'collect' && (
                      <motion.div
                        key="collect"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -20, opacity: 0 }}
                        className="space-y-4"
                      >
                        <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
                          <Printer className="w-10 h-10 animate-pulse" />
                        </div>
                        <div>
                          <p className="font-heading font-black text-lg text-ink">Printing Finished!</p>
                          <p className="text-xs text-zinc-500 mt-1">Please collect your 12 sheets from tray.</p>
                          <p className="text-[10px] text-q-magenta font-bold mt-2">🔒 File shredded from server</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Bottom Bar Info */}
                <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400 font-semibold">
                  <span>Step {activeStep + 1} of 4</span>
                  <span className="flex items-center gap-1 text-ink font-bold">
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
