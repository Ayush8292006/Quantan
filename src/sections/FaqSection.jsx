import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageSquare } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { FAQS } from '../data/faqs';
import { ScrollSlideIn } from '../components/ScrollAnimations';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (idx) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-20 md:py-28 bg-white border-b border-black/10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="Clear Answers"
          title="Frequently Asked"
          gradientWord="Questions."
          subtitle="Everything you need to know about document encryption, UPI transactions, maintenance, and partner earnings."
          align="center"
          className="mb-14"
        />

        {/* Accordion List with Left & Right Slides */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <ScrollSlideIn
                key={idx}
                direction={idx % 2 === 0 ? 'left' : 'right'}
                distance={50}
                delay={idx * 0.04}
              >
                <div
                  className={`rounded-3xl border-2 transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? 'border-black bg-zinc-50 shadow-sm'
                      : 'border-black/10 bg-white hover:border-black/30'
                  }`}
                >
                  <button
                    onClick={() => toggle(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-q-pink px-2.5 py-0.5 rounded-full bg-q-pink/10 border border-q-pink/20 shrink-0 hidden sm:inline">
                        {faq.category}
                      </span>
                      <h3 className="font-heading font-black text-base sm:text-lg text-ink">
                        {faq.question}
                      </h3>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full border-2 border-black flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-ink text-white' : 'bg-white text-ink'
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="px-6 pb-6 pt-2 text-sm text-zinc-600 leading-relaxed border-t border-black/5 font-normal">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollSlideIn>
            );
          })}
        </div>

        {/* Still Have Questions Bar Sliding from Bottom */}
        <ScrollSlideIn direction="up" distance={40} delay={0.2} className="mt-12">
          <div className="p-6 rounded-3xl bg-zinc-50 border-2 border-black flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-r from-q-orange to-q-pink flex items-center justify-center text-white shrink-0">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <p className="font-heading font-bold text-ink text-sm sm:text-base">
                  Have a unique requirement or campus RFP?
                </p>
                <p className="text-xs text-zinc-500 font-medium">
                  Our operations team responds on WhatsApp within 15 minutes.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/918805270104"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all shrink-0 cursor-pointer"
            >
              Chat with an Engineer
            </a>
          </div>
        </ScrollSlideIn>

      </div>
    </section>
  );
}
