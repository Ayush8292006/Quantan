import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Play, X, CheckCircle2, TrendingUp } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { TESTIMONIALS, VIDEO_TESTIMONIALS } from '../data/testimonials';
import { ScrollSlideIn } from '../components/ScrollAnimations';

export default function TestimonialsSection() {
  const [activeVideo, setActiveVideo] = useState(null);

  const col1 = TESTIMONIALS.filter((_, i) => i % 2 === 0);
  const col2 = TESTIMONIALS.filter((_, i) => i % 2 !== 0);

  return (
    <section className="py-20 md:py-28 bg-white border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="The Wall of Trust"
          title="Loved by Students."
          gradientWord="Profitable for Partners."
          subtitle="Real reviews from kiosk owners doubling their revenue and college students getting last-minute assignments printed at midnight."
          align="center"
          className="mb-14"
        />

        {/* Video Testimonials Showcase Strip Sliding Left & Right */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {VIDEO_TESTIMONIALS.map((vid, idx) => (
            <ScrollSlideIn
              key={vid.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              distance={70}
              duration={0.6}
            >
              <div
                onClick={() => setActiveVideo(vid)}
                className="group relative h-64 sm:h-72 rounded-3xl overflow-hidden border-2 border-black shadow-md cursor-pointer"
              >
                <img
                  src={vid.thumbnail}
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/90 text-ink flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-q-orange group-hover:to-q-pink group-hover:text-white transition-all">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>

                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                    Video Story • {vid.duration}
                  </span>
                  <h4 className="mt-2 font-heading font-black text-lg text-white group-hover:text-q-cyan transition-colors">
                    {vid.title}
                  </h4>
                  <p className="text-xs text-zinc-300 mt-1">
                    {vid.author} — <span className="text-zinc-400">{vid.role}</span>
                  </p>
                </div>
              </div>
            </ScrollSlideIn>
          ))}
        </div>

        {/* Two Opposing Columns: Column 1 SLIDES FROM LEFT, Column 2 SLIDES FROM RIGHT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Column 1 (Sliding from Left) */}
          <div className="space-y-6">
            {col1.map((card, idx) => (
              <ScrollSlideIn key={card.id} direction="left" distance={60} delay={idx * 0.08}>
                <TestimonialCard card={card} />
              </ScrollSlideIn>
            ))}
          </div>

          {/* Column 2 (Sliding from Right) */}
          <div className="space-y-6">
            {col2.map((card, idx) => (
              <ScrollSlideIn key={card.id} direction="right" distance={60} delay={idx * 0.08}>
                <TestimonialCard card={card} />
              </ScrollSlideIn>
            ))}
          </div>

        </div>

      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setActiveVideo(null)}
          >
            <div
              className="relative w-full max-w-3xl bg-ink rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between p-4 bg-zinc-900 border-b border-white/10 text-white">
                <span className="text-sm font-bold font-heading">{activeVideo.title}</span>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="aspect-video w-full">
                <iframe
                  src={activeVideo.videoUrl}
                  title={activeVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function TestimonialCard({ card }) {
  const isPartner = card.type === 'partner';

  return (
    <div
      className={`p-6 sm:p-7 rounded-3xl border-2 transition-all duration-300 hover:shadow-lg ${
        isPartner
          ? 'bg-zinc-50 border-black'
          : 'bg-white border-black/10 hover:border-black'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl text-white font-heading font-black text-sm flex items-center justify-center shadow-md ${card.avatarBg}`}
          >
            {card.avatar}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-heading font-black text-base text-ink">
                {card.name}
              </h4>
              {!card.isPlaceholder && (
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  Verified Review
                </span>
              )}
            </div>
            <p className="text-xs text-zinc-500 font-medium">
              {card.role} • {card.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-0.5 text-amber-400">
          {[...Array(card.rating)].map((_, i) => (
            <Star key={i} className="w-3.5 h-3.5 fill-current" />
          ))}
        </div>
      </div>

      {card.earningsHighlight && (
        <div className="mt-4 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 flex items-center gap-2 text-xs font-bold">
          <TrendingUp className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{card.earningsHighlight}</span>
        </div>
      )}

      <p className="mt-4 text-sm text-zinc-700 leading-relaxed font-normal">
        "{card.quote}"
      </p>

      <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-zinc-400">
        <span>Source: {card.source}</span>
        {card.isPlaceholder && (
          <span className="font-mono text-[9px] text-zinc-400 uppercase">
            Placeholder Review
          </span>
        )}
      </div>
    </div>
  );
}
