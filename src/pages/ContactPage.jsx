import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  Building,
  HelpCircle
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import GradientButton from '../components/GradientButton';
import { validateIndianPhone, validateEmail } from '../services/booking';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    inquiryType: 'Hardware Purchase / Kiosk Booking',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!formData.firstName.trim()) errs.firstName = 'First name is required';
    if (!validateIndianPhone(formData.phone)) errs.phone = 'Valid 10-digit Indian phone is required';
    if (formData.email && !validateEmail(formData.email)) errs.email = 'Valid email is required';
    if (!formData.message.trim()) errs.message = 'Please provide a brief message';

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="pt-24 pb-20 bg-mist/30 min-h-screen">
      
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-black/5 text-ink border border-black/10 mb-4"
        >
          <Clock className="w-3.5 h-3.5 text-emerald-600" />
          <span>SLA: 24-Hour Express Response</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-heading font-black text-4xl sm:text-6xl text-ink tracking-tight"
        >
          Let's Talk About <br className="hidden sm:inline" />
          <span className="text-gradient">Smart Printing.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-zinc-600 max-w-xl mx-auto leading-relaxed"
        >
          Have questions about deploying a kiosk at your campus, ordering wholesale consumables, or scheduling a technical demo? We're here to help.
        </motion.p>
      </section>

      {/* 2. Contact Information Grid + Interactive Form */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Contact Info & Headquarters */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Cards */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border-2 border-black shadow-sm space-y-6">
              <h3 className="font-heading font-black text-xl text-ink">
                Direct Communication Channels
              </h3>

              <div className="space-y-4">
                <a
                  href="https://wa.me/918805270104"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 hover:border-emerald-500 flex items-center gap-4 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">Fastest Reply</span>
                    <span className="font-heading font-black text-sm text-ink group-hover:text-emerald-800">
                      WhatsApp: +91 88052 70104
                    </span>
                  </div>
                </a>

                <a
                  href="tel:+918805270104"
                  className="p-4 rounded-2xl bg-mist border border-black/10 hover:border-black flex items-center gap-4 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-ink text-white flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Phone Support</span>
                    <span className="font-heading font-black text-sm text-ink group-hover:text-q-blue">
                      +91 88052 70104
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:contact@quantan.in"
                  className="p-4 rounded-2xl bg-mist border border-black/10 hover:border-black flex items-center gap-4 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-ink text-white flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 block">Email Inquiries</span>
                    <span className="font-heading font-black text-sm text-ink group-hover:text-q-pink">
                      contact@quantan.in
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Office & Manufacturing Hub */}
            <div className="p-6 sm:p-8 rounded-3xl bg-ink text-white border-2 border-black space-y-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-q-cyan animate-bounce" />
                <h4 className="font-heading font-black text-lg text-white">
                  Quantan Innovations Pvt. Ltd.
                </h4>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed">
                Hardware Assembly & IoT Innovation Lab, Maharashtra, India.
              </p>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                <span>Working Hours: Mon - Sat</span>
                <span className="text-emerald-400 font-bold">9:00 AM - 7:00 PM IST</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-black shadow-xl p-6 sm:p-10">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12 space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-500">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-black text-2xl text-ink">
                  Message Sent Successfully!
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 max-w-md mx-auto">
                  Thank you, <strong>{formData.firstName}</strong>. Our team has received your message and will respond via WhatsApp or phone call within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-bold text-ink underline mt-4"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <h3 className="font-heading font-black text-2xl text-ink">
                    Send Us a Message
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">
                    Fill in your details and an executive will get in touch.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label className="block text-xs font-bold uppercase text-ink mb-1">
                      First Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className={`w-full p-3 rounded-xl border-2 font-medium text-xs outline-none ${
                        errors.firstName ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                      }`}
                    />
                    {errors.firstName && (
                      <span className="text-[10px] text-red-500 font-bold mt-1 block">{errors.firstName}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-ink mb-1">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Kumar"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full p-3 rounded-xl border-2 border-black/15 font-medium text-xs focus:border-black outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-ink mb-1">
                      WhatsApp / Mobile Phone *
                    </label>
                    <input
                      type="tel"
                      placeholder="10-digit number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full p-3 rounded-xl border-2 font-medium text-xs outline-none ${
                        errors.phone ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                      }`}
                    />
                    {errors.phone && (
                      <span className="text-[10px] text-red-500 font-bold mt-1 block">{errors.phone}</span>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-ink mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="name@college.edu"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full p-3 rounded-xl border-2 font-medium text-xs outline-none ${
                        errors.email ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-500 font-bold mt-1 block">{errors.email}</span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">
                    Nature of Inquiry
                  </label>
                  <select
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full p-3 rounded-xl border-2 border-black/15 font-bold text-xs bg-white focus:border-black outline-none"
                  >
                    <option>Hardware Purchase / Kiosk Booking</option>
                    <option>Campus / University RFP Tender</option>
                    <option>Shop Franchise / Partnership</option>
                    <option>Technical Support & Consumables Refill</option>
                    <option>Press, Media or Investor Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">
                    Message / Requirements *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your campus or store, expected daily prints, or specific questions..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full p-3 rounded-xl border-2 font-medium text-xs outline-none ${
                      errors.message ? 'border-red-500 bg-red-50' : 'border-black/15 focus:border-black'
                    }`}
                  />
                  {errors.message && (
                    <span className="text-[10px] text-red-500 font-bold mt-1 block">{errors.message}</span>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-2xl bg-ink hover:bg-black text-white font-heading font-black text-sm shadow-xl flex items-center justify-center gap-2 transition-all hover:scale-102 active:scale-98 disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>
      </section>

    </div>
  );
}
