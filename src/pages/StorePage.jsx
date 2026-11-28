import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Zap,
  Upload,
  MessageSquare,
  HelpCircle,
  FileCheck,
  AlertCircle,
  Send,
  Star,
  Printer
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRODUCTS, COLOR_SWATCHES, TRUST_BADGES } from '../data/products';
import { STORE_FAQS } from '../data/faqs';
import { submitBookingLead, generateWhatsAppLink, validateIndianPhone, validateEmail, validatePincode } from '../services/booking';
import GradientButton from '../components/GradientButton';

export default function StorePage() {
  const [selectedModelId, setSelectedModelId] = useState('pro');
  const [selectedColor, setSelectedColor] = useState(COLOR_SWATCHES[0]);
  const [customLogoPreview, setCustomLogoPreview] = useState(null);
  const [kioskRotateDeg, setKioskRotateDeg] = useState(0);

  // Multi-step booking form state
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    modelId: 'pro',
    quantity: 1,
    locationType: 'Engineering College / University',
    city: '',
    pincode: '',
    name: '',
    phone: '',
    email: '',
    businessName: '',
    preferredCallback: 'Immediate (Within 30 mins)',
    notes: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(null);

  const bookingFormRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const selectedModel = PRODUCTS.find((p) => p.id === selectedModelId) || PRODUCTS[1];

  // Sync model selection with form
  const handleModelChange = (id) => {
    setSelectedModelId(id);
    setFormData((prev) => ({ ...prev, modelId: id }));
  };

  // Logo upload preview
  const handleLogoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomLogoPreview(url);
    }
  };

  // Step Validation
  const validateStep = (step) => {
    const errors = {};

    if (step === 2) {
      if (!formData.city.trim()) errors.city = 'City name is required';
      if (!formData.pincode.trim() || !validatePincode(formData.pincode)) {
        errors.pincode = 'Enter a valid 6-digit Indian PIN code';
      }
    }

    if (step === 3) {
      if (!formData.name.trim()) errors.name = 'Contact name is required';
      const cleanPhone = validateIndianPhone(formData.phone);
      if (!cleanPhone) {
        errors.phone = 'Enter a valid 10-digit Indian phone number (e.g. 9876543210)';
      }
      if (formData.email && !validateEmail(formData.email)) {
        errors.email = 'Enter a valid email address';
      }
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  // Form Submission
  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (!validateStep(3)) {
      setCurrentStep(3);
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await submitBookingLead({
        ...formData,
        selectedColor: selectedColor.name,
        modelName: selectedModel.name,
      });

      setBookingSuccess(result);

      // Trigger Confetti Celebration!
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#FF8A00', '#FF2E8A', '#C026D3', '#22C3EE'],
        });
      } catch (err) {
        console.warn(err);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToBooking = () => {
    bookingFormRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pt-24 pb-20 bg-mist/40 min-h-screen">
      
      {/* 1. Hero Apple-Style Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-black/5 text-ink border border-black/10 mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-q-pink" />
          <span>Quantan Direct Hardware Store</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading font-black text-4xl sm:text-6xl text-ink tracking-tight"
        >
          Own the Machine. <br className="hidden sm:inline" />
          <span className="text-gradient">Automate Your Revenue.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed"
        >
          Select from our three commercial self-service kiosks. Free pan-India doorstep delivery, lifetime cloud access, and zero revenue sharing.
        </motion.p>
      </section>

      {/* 2. Interactive 3D Kiosk Showcase & Customization Configurator */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-white rounded-3xl border-2 border-black shadow-xl p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left: Interactive 3D Rotatable Kiosk Viewer */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center p-6 bg-mist/60 rounded-3xl border border-black/10 relative overflow-hidden min-h-[460px]">
              
              {/* Background Glow matching selected model accent */}
              <div
                className="absolute w-72 h-72 rounded-full blur-3xl opacity-25 pointer-events-none transition-colors duration-500"
                style={{ backgroundColor: selectedModel.colorAccent }}
              />

              {/* Kiosk Mockup with Custom Color & Custom Logo Overlay */}
              <motion.div
                key={selectedModel.id}
                animate={{ rotateY: kioskRotateDeg }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="relative z-10 flex flex-col items-center cursor-grab active:cursor-grabbing"
              >
                <div className="relative">
                  <img
                    src={selectedModel.image}
                    alt={selectedModel.name}
                    className="w-64 sm:w-80 max-h-[440px] object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.2)]"
                  />

                  {/* Brand Logo Upload Preview Placed on Kiosk Body */}
                  {customLogoPreview && (
                    <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white/95 rounded-xl border border-black/20 p-1 flex items-center justify-center shadow-md">
                      <img
                        src={customLogoPreview}
                        alt="Custom Branding"
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}

                  {/* Model Tag */}
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-ink text-white font-heading font-black text-xs px-3.5 py-1 rounded-full shadow-lg border border-white/20 whitespace-nowrap">
                    {selectedModel.name} • {selectedColor.name}
                  </div>
                </div>
              </motion.div>

              {/* Angle Rotation Controls */}
              <div className="mt-8 pt-4 border-t border-black/5 flex items-center gap-3 text-xs font-bold text-zinc-500">
                <span>View Angle:</span>
                <div className="flex gap-2">
                  {[
                    { label: 'Front Perspective', deg: 0 },
                    { label: 'Slight Left', deg: -12 },
                    { label: 'Slight Right', deg: 12 },
                  ].map((angle, idx) => (
                    <button
                      key={idx}
                      onClick={() => setKioskRotateDeg(angle.deg)}
                      className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                        kioskRotateDeg === angle.deg
                          ? 'bg-ink text-white shadow-sm'
                          : 'bg-white text-zinc-600 hover:bg-zinc-200'
                      }`}
                    >
                      {angle.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Model Configurator & Color Swatches */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-q-pink">
                  Configure Your Machine
                </span>
                <h2 className="font-heading font-black text-3xl text-ink mt-1">
                  {selectedModel.name}
                </h2>
                <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                  {selectedModel.description}
                </p>
              </div>

              {/* Price & ROI Strip */}
              <div className="p-5 rounded-2xl bg-mist border-2 border-black flex flex-wrap items-baseline justify-between gap-4">
                <div>
                  <span className="text-xs text-zinc-500 font-bold uppercase">Cash Price (Excl. GST)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-black text-3xl text-ink">
                      {selectedModel.priceFormatted}
                    </span>
                    <span className="text-xs text-zinc-400 line-through">
                      {selectedModel.originalPrice}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-emerald-600 block mt-0.5">
                    EMI available from {selectedModel.emiStartsAt}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-zinc-500 font-bold uppercase">Est. Monthly Profit</span>
                  <div className="font-heading font-black text-xl text-gradient">
                    {selectedModel.estMonthlyNetProfit}
                  </div>
                  <span className="text-xs text-zinc-500 font-bold block mt-0.5">
                    Payback: {selectedModel.estPaybackMonths}
                  </span>
                </div>
              </div>

              {/* RAL Color Swatches Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-ink">Chassis Powder Coat Color:</span>
                  <span className="text-zinc-500">{selectedColor.name}</span>
                </div>
                <div className="flex gap-3">
                  {COLOR_SWATCHES.map((swatch, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedColor(swatch)}
                      className={`w-10 h-10 rounded-2xl transition-all flex items-center justify-center ${
                        selectedColor.name === swatch.name
                          ? 'ring-2 ring-black ring-offset-2 scale-110 shadow-md'
                          : 'opacity-85 hover:opacity-100 hover:scale-105'
                      }`}
                      style={{
                        backgroundColor: swatch.hex,
                        border: `2px solid ${swatch.border}`,
                      }}
                      title={swatch.name}
                    >
                      {selectedColor.name === swatch.name && (
                        <Check
                          className={`w-4 h-4 ${
                            swatch.hex === '#FFFFFF' ? 'text-black' : 'text-white'
                          }`}
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Logo Upload Preview for Campuses / Shops */}
              <div className="p-4 rounded-2xl bg-zinc-50 border border-black/10 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-ink">
                  <span className="flex items-center gap-1.5">
                    <Upload className="w-3.5 h-3.5 text-q-blue" />
                    <span>Upload Your Brand Logo for Kiosk Wrap</span>
                  </span>
                  {customLogoPreview && (
                    <button
                      onClick={() => setCustomLogoPreview(null)}
                      className="text-red-500 hover:underline text-[11px]"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/png, image/jpeg, image/svg+xml"
                  onChange={handleLogoUpload}
                  className="block w-full text-xs text-zinc-500 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-ink file:text-white hover:file:bg-zinc-800 cursor-pointer"
                />
                <p className="text-[11px] text-zinc-400">
                  Optional. Preview your university, hospital, or shop emblem live on the kiosk facade.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={scrollToBooking}
                  className="flex-1 py-3.5 px-6 rounded-2xl bg-ink hover:bg-black text-white font-heading font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-102 active:scale-98"
                >
                  <span>Book {selectedModel.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={generateWhatsAppLink({
                    modelName: selectedModel.name,
                    quantity: formData.quantity,
                    city: formData.city,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3.5 px-6 rounded-2xl border-2 border-black bg-white hover:bg-mist text-ink font-heading font-bold text-sm flex items-center justify-center gap-2 transition-all hover:scale-102 active:scale-98"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. Three Models Cards Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-q-orange">
            Model Lineup
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-ink mt-1">
            Choose the Right Machine for Your Volume
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCTS.map((prod) => {
            const isSelected = selectedModelId === prod.id;
            return (
              <div
                key={prod.id}
                onClick={() => handleModelChange(prod.id)}
                className={`p-6 sm:p-8 rounded-3xl border-2 transition-all duration-300 flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-white border-black shadow-2xl scale-[1.02]'
                    : 'bg-white/70 border-black/10 hover:border-black/40 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        prod.isPopular
                          ? 'bg-gradient-to-r from-q-orange to-q-pink text-white'
                          : 'bg-zinc-100 text-zinc-700'
                      }`}
                    >
                      {prod.badge}
                    </span>
                    {isSelected && (
                      <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selected
                      </span>
                    )}
                  </div>

                  <h3 className="font-heading font-black text-2xl text-ink mt-3">
                    {prod.name}
                  </h3>
                  <p className="text-xs font-bold text-q-blue mt-0.5">
                    {prod.tagline}
                  </p>

                  <div className="mt-4 pt-4 border-t border-black/5">
                    <div className="flex items-baseline gap-2">
                      <span className="font-heading font-black text-2xl text-ink">
                        {prod.priceFormatted}
                      </span>
                      <span className="text-xs text-zinc-400 line-through">
                        {prod.originalPrice}
                      </span>
                    </div>
                    <span className="text-[11px] text-zinc-500 font-semibold block mt-0.5">
                      EMI from {prod.emiStartsAt}
                    </span>
                  </div>

                  {/* Bullet Specs */}
                  <ul className="mt-6 space-y-2 text-xs text-zinc-600">
                    <li className="flex items-center gap-2">
                      <Zap className="w-3.5 h-3.5 text-q-orange shrink-0" />
                      <span>Speed: <strong>{prod.speedPpm}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Printer className="w-3.5 h-3.5 text-q-pink shrink-0" />
                      <span>Paper Capacity: <strong>{prod.paperCapacity}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Operating Cost: <strong>{prod.operatingCost}</strong></span>
                    </li>
                    <li className="flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-q-cyan shrink-0" />
                      <span>Warranty: <strong>{prod.warranty}</strong></span>
                    </li>
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-black/5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleModelChange(prod.id);
                      scrollToBooking();
                    }}
                    className={`w-full py-2.5 rounded-xl font-heading font-black text-xs transition-all ${
                      isSelected
                        ? 'bg-ink text-white shadow-md'
                        : 'bg-zinc-100 hover:bg-zinc-200 text-ink'
                    }`}
                  >
                    Select & Configure
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Animated Comparison Spec Table */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white rounded-3xl border-2 border-black p-6 sm:p-10 shadow-lg overflow-x-auto">
          <div className="mb-6">
            <h3 className="font-heading font-black text-2xl text-ink">
              Side-by-Side Model Comparison
            </h3>
            <p className="text-xs text-zinc-500 font-medium">
              Transparent specifications and hardware metrics for each unit.
            </p>
          </div>

          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-black">
                <th className="py-3 px-4 font-heading font-black text-ink uppercase text-xs">Features & Specs</th>
                {PRODUCTS.map((p) => (
                  <th
                    key={p.id}
                    className={`py-3 px-4 font-heading font-black ${
                      p.id === selectedModelId ? 'text-q-pink bg-mist/70 rounded-t-xl' : 'text-ink'
                    }`}
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Hardware Cash Price</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 font-black ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    {p.priceFormatted}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Printing Engine</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    {p.printEngine}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Speed (PPM)</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 font-bold ${p.id === selectedModelId ? 'bg-mist/70 text-q-blue' : ''}`}>
                    {p.speedPpm}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Paper Capacity</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    {p.paperCapacity}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Color Printing</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    {p.colorCapability}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Touch Display Screen</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    {p.touchScreen}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Cost per B/W Sheet</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 font-bold text-emerald-600 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    {p.printCostBw}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Software Access & Telemetry</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    Lifetime Cloud Dashboard Included
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 px-4 font-bold text-zinc-700">Delivery & Setup</td>
                {PRODUCTS.map((p) => (
                  <td key={p.id} className={`py-3 px-4 font-bold text-emerald-600 ${p.id === selectedModelId ? 'bg-mist/70' : ''}`}>
                    Free Pan-India Doorstep Delivery
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. Trust Badges Row */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {TRUST_BADGES.map((b, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-white border-2 border-black/10 text-center space-y-1">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 mx-auto" />
              <h4 className="font-heading font-black text-xs text-ink">{b.title}</h4>
              <p className="text-[10px] text-zinc-500 leading-tight">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Multi-Step Booking / Order Form */}
      <section ref={bookingFormRef} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-white rounded-3xl border-2 border-black shadow-2xl p-6 sm:p-10 relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-q-pink">
              Direct Manufacturer Booking
            </span>
            <h2 className="font-heading font-black text-2xl sm:text-3xl text-ink mt-1">
              Book Your Quantan Kiosk
            </h2>
            <p className="text-xs sm:text-sm text-zinc-500 mt-1">
              Complete the quick 4-step deployment request. Our operations engineer will reach out with the dispatch schedule and invoice.
            </p>
          </div>

          {/* Progress Bar with Step Indicator */}
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs font-bold mb-2 text-zinc-400">
              <span className={currentStep >= 1 ? 'text-q-orange' : ''}>1. Model</span>
              <span className={currentStep >= 2 ? 'text-q-pink' : ''}>2. Location</span>
              <span className={currentStep >= 3 ? 'text-q-magenta' : ''}>3. Contact</span>
              <span className={currentStep >= 4 ? 'text-q-purple' : ''}>4. Review</span>
            </div>
            <div className="w-full h-2.5 bg-mist rounded-full overflow-hidden border border-black/10">
              <motion.div
                className="h-full bg-gradient-to-r from-q-orange via-q-pink to-q-purple rounded-full"
                animate={{ width: `${(currentStep / 4) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Success State Animation */}
          {bookingSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-10 space-y-6"
            >
              <div className="relative w-24 h-24 mx-auto">
                <div className="w-24 h-24 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-500 shadow-xl">
                  <Printer className="w-12 h-12 animate-pulse" />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                  Booking Request Received ✓
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-ink">
                  Congratulations, {formData.name || 'Partner'}!
                </h3>
                <p className="text-sm text-zinc-600 max-w-md mx-auto">
                  Your reference ID is <strong className="text-ink font-mono">{bookingSuccess.bookingId}</strong>. A Quantan deployment manager has been assigned to your order.
                </p>
              </div>

              {/* Printed Paper Ticket Animation */}
              <div className="max-w-sm mx-auto p-4 rounded-2xl bg-mist border-2 border-dashed border-black/30 text-left text-xs space-y-2">
                <div className="flex justify-between font-bold border-b border-black/10 pb-2">
                  <span>Selected Model:</span>
                  <span className="text-q-pink">{selectedModel.name}</span>
                </div>
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span className="font-bold">{formData.quantity} unit(s)</span>
                </div>
                <div className="flex justify-between">
                  <span>Installation City:</span>
                  <span className="font-bold">{formData.city} ({formData.pincode})</span>
                </div>
                <div className="flex justify-between">
                  <span>Callback SLA:</span>
                  <span className="font-bold text-emerald-600">{formData.preferredCallback}</span>
                </div>
              </div>

              {/* Instant WhatsApp Continuation Button */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <a
                  href={generateWhatsAppLink({
                    modelName: selectedModel.name,
                    quantity: formData.quantity,
                    city: formData.city,
                    name: formData.name,
                    locationType: formData.locationType,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-heading font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-105"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Continue on WhatsApp with Booking ID</span>
                </a>

                <button
                  onClick={() => {
                    setBookingSuccess(null);
                    setCurrentStep(1);
                  }}
                  className="text-xs font-bold text-zinc-500 hover:text-ink underline"
                >
                  Book another machine
                </button>
              </div>
            </motion.div>
          ) : (
            /* Form Steps */
            <form onSubmit={handleSubmitBooking}>
              <AnimatePresence mode="wait">
                
                {/* Step 1: Model & Quantity */}
                {currentStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="space-y-3">
                      <label className="block text-xs font-bold uppercase text-ink">
                        Selected Machine Model:
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {PRODUCTS.map((prod) => (
                          <div
                            key={prod.id}
                            onClick={() => handleModelChange(prod.id)}
                            className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                              selectedModelId === prod.id
                                ? 'bg-mist border-black shadow-md'
                                : 'bg-white border-black/10 hover:border-black/30'
                            }`}
                          >
                            <span className="font-heading font-black text-sm text-ink block">{prod.name}</span>
                            <span className="font-extrabold text-xs text-q-pink mt-1 block">{prod.priceFormatted}</span>
                            <span className="text-[10px] text-zinc-500 block mt-1">{prod.tagline}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 max-w-xs">
                      <label className="block text-xs font-bold uppercase text-ink">
                        Quantity of Kiosks:
                      </label>
                      <select
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
                        className="w-full p-3 rounded-xl border-2 border-black/15 font-bold text-sm bg-white focus:border-black outline-none"
                      >
                        <option value={1}>1 Unit (Single Point Deployment)</option>
                        <option value={2}>2 Units (Hostel + Academic Block)</option>
                        <option value={3}>3 Units (Multi-Location Cluster)</option>
                        <option value={5}>5+ Units (Campus Wide Fleet)</option>
                      </select>
                    </div>

                    <div className="pt-4 flex justify-end">
                      <button
                        type="button"
                        onClick={nextStep}
                        className="px-6 py-3 rounded-2xl bg-ink text-white font-heading font-black text-xs flex items-center gap-2 hover:bg-zinc-800 transition-all"
                      >
                        <span>Next: Location Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Location Type & City/Pincode */}
                {currentStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-xs font-bold uppercase text-ink mb-1.5">
                        Installation Site / Facility Type:
                      </label>
                      <select
                        value={formData.locationType}
                        onChange={(e) => setFormData({ ...formData, locationType: e.target.value })}
                        className="w-full p-3 rounded-xl border-2 border-black/15 font-bold text-sm bg-white focus:border-black outline-none"
                      >
                        <option>Engineering College / University</option>
                        <option>Student Hostel / PG Lobby</option>
                        <option>Print & Photocopy Shop</option>
                        <option>Cyber Cafe / Stationery Store</option>
                        <option>Co-Working Space / IT Park</option>
                        <option>Court Complex / Government Office</option>
                        <option>Other Commercial Space</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-ink mb-1">
                          City / District *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Pune, Mumbai, Bengaluru"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className={`w-full p-3 rounded-xl border-2 font-medium text-sm outline-none ${
                            formErrors.city ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                          }`}
                        />
                        {formErrors.city && (
                          <span className="text-[11px] text-red-500 font-bold mt-1 block">{formErrors.city}</span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-ink mb-1">
                          Delivery PIN Code *
                        </label>
                        <input
                          type="text"
                          maxLength={6}
                          placeholder="6-digit Indian PIN"
                          value={formData.pincode}
                          onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                          className={`w-full p-3 rounded-xl border-2 font-medium text-sm outline-none ${
                            formErrors.pincode ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                          }`}
                        />
                        {formErrors.pincode && (
                          <span className="text-[11px] text-red-500 font-bold mt-1 block">{formErrors.pincode}</span>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="text-xs font-bold text-zinc-500 hover:text-ink"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="px-6 py-3 rounded-2xl bg-ink text-white font-heading font-black text-xs flex items-center gap-2 hover:bg-zinc-800 transition-all"
                      >
                        <span>Next: Contact Info</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Contact Details */}
                {currentStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-ink mb-1">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={`w-full p-3 rounded-xl border-2 font-medium text-sm outline-none ${
                            formErrors.name ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                          }`}
                        />
                        {formErrors.name && (
                          <span className="text-[11px] text-red-500 font-bold mt-1 block">{formErrors.name}</span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-ink mb-1">
                          WhatsApp / Mobile Phone *
                        </label>
                        <input
                          type="tel"
                          placeholder="10-digit number (e.g. 9876543210)"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={`w-full p-3 rounded-xl border-2 font-medium text-sm outline-none ${
                            formErrors.phone ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                          }`}
                        />
                        {formErrors.phone && (
                          <span className="text-[11px] text-red-500 font-bold mt-1 block">{formErrors.phone}</span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase text-ink mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          placeholder="name@business.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={`w-full p-3 rounded-xl border-2 font-medium text-sm outline-none ${
                            formErrors.email ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                          }`}
                        />
                        {formErrors.email && (
                          <span className="text-[11px] text-red-500 font-bold mt-1 block">{formErrors.email}</span>
                        )}
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase text-ink mb-1">
                          Business / College Name
                        </label>
                        <input
                          type="text"
                          placeholder="Optional"
                          value={formData.businessName}
                          onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                          className="w-full p-3 rounded-xl border-2 border-black/15 font-medium text-sm focus:border-black outline-none"
                        />
                      </div>
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="text-xs font-bold text-zinc-500 hover:text-ink"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="px-6 py-3 rounded-2xl bg-ink text-white font-heading font-black text-xs flex items-center gap-2 hover:bg-zinc-800 transition-all"
                      >
                        <span>Next: Review & Submit</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Review & Final Submission */}
                {currentStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="p-4 rounded-2xl bg-mist border border-black/10 space-y-2 text-xs">
                      <div className="flex justify-between font-bold">
                        <span>Selected Model:</span>
                        <span className="text-q-pink">{selectedModel.name} ({formData.quantity} unit)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Location & PIN:</span>
                        <span className="font-semibold">{formData.city}, PIN: {formData.pincode}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Contact Person:</span>
                        <span className="font-semibold">{formData.name} ({formData.phone})</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-ink mb-1">
                        Preferred Call-back Time:
                      </label>
                      <select
                        value={formData.preferredCallback}
                        onChange={(e) => setFormData({ ...formData, preferredCallback: e.target.value })}
                        className="w-full p-3 rounded-xl border-2 border-black/15 font-bold text-sm bg-white focus:border-black outline-none"
                      >
                        <option>Immediate (Within 30 mins)</option>
                        <option>Today Afternoon (2 PM - 5 PM)</option>
                        <option>Tomorrow Morning (10 AM - 1 PM)</option>
                        <option>Weekend Consultation</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase text-ink mb-1">
                        Additional Notes / RFP Details (Optional):
                      </label>
                      <textarea
                        rows={2}
                        placeholder="Any questions on power socket, internet, or space requirements..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full p-3 rounded-xl border-2 border-black/15 font-medium text-xs focus:border-black outline-none"
                      />
                    </div>

                    <div className="pt-4 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="text-xs font-bold text-zinc-500 hover:text-ink"
                      >
                        ← Back
                      </button>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-8 py-4 rounded-2xl bg-gradient-to-r from-q-orange via-q-pink to-q-purple text-white font-heading font-black text-sm shadow-xl flex items-center gap-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span>Submitting Request...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Confirm & Submit Booking</span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </form>
          )}

        </div>
      </section>

      {/* 7. Store Specific FAQs */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center mb-8">
          <h3 className="font-heading font-black text-2xl text-ink">
            Frequently Asked Buying Questions
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {STORE_FAQS.map((faq, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-black/10 space-y-2">
              <h4 className="font-heading font-bold text-sm text-ink">{faq.question}</h4>
              <p className="text-xs text-zinc-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Sticky Bottom Bar on Mobile */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/95 backdrop-blur-md border-t-2 border-black p-3.5 flex items-center justify-between shadow-2xl">
        <div>
          <span className="text-[10px] font-bold text-zinc-500 uppercase block">Selected Model:</span>
          <span className="font-heading font-black text-sm text-ink">{selectedModel.name}</span>
          <span className="text-xs font-extrabold text-q-pink ml-1.5">{selectedModel.priceFormatted}</span>
        </div>

        <button
          onClick={scrollToBooking}
          className="px-5 py-2.5 rounded-xl bg-ink text-white font-heading font-black text-xs shadow-md"
        >
          Book Now
        </button>
      </div>

    </div>
  );
}
