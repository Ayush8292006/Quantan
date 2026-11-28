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
    <section className="py-16 md:py-28 bg-white border-b border-black/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="The Wall of Trust"
          title="Loved by Students."
          gradientWord="Profitable for Partners."
          subtitle="Real reviews from kiosk owners doubling their revenue and college students getting last-minute assignments printed at midnight."
          align="center"
          className="mb-8 sm:mb-14"
        />

        {/* Video Testimonials Showcase Strip */}
        <div className="flex md:grid md:grid-cols-2 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible pb-3 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0 mb-8 sm:mb-14">
          {VIDEO_TESTIMONIALS.map((vid, idx) => (
            <div
              key={vid.id}
              className="w-[85vw] sm:w-[380px] md:w-auto shrink-0 snap-center"
            >
              <ScrollSlideIn
                direction={idx % 2 === 0 ? 'left' : 'right'}
                distance={50}
                duration={0.6}
              >
                <div
                  onClick={() => setActiveVideo(vid)}
                  className="group relative h-56 sm:h-72 rounded-3xl overflow-hidden border-2 border-black shadow-md cursor-pointer"
                >
                  <img
                    src={vid.thumbnail}
                    alt={vid.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />

                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 sm:w-14 h-12 sm:h-14 rounded-full bg-white/90 text-ink flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-gradient-to-r group-hover:from-q-orange group-hover:to-q-pink group-hover:text-white transition-all">
                    <Play className="w-4 sm:w-5 h-4 sm:h-5 fill-current ml-0.5" />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/20 backdrop-blur-md">
                      Video Story • {vid.duration}
                    </span>
                    <h4 className="mt-1.5 font-heading font-black text-sm sm:text-lg text-white group-hover:text-q-cyan transition-colors">
                      {vid.title}
                    </h4>
                    <p className="text-[11px] sm:text-xs text-zinc-300 mt-0.5">
                      {vid.author} — <span className="text-zinc-400">{vid.role}</span>
                    </p>
                  </div>
                </div>
              </ScrollSlideIn>
            </div>
          ))}
        </div>

        {/* Mobile Swipe Notice */}
        <div className="flex md:hidden items-center justify-between mb-3 text-xs font-bold text-zinc-500 px-1">
          <span>Swipe reviews horizontally →</span>
          <span className="text-[10px] bg-black/5 px-2 py-0.5 rounded-full font-mono">{TESTIMONIALS.length} Reviews</span>
        </div>

        {/* Mobile: Horizontal Swipe Slider | Desktop: Two Columns */}
        <div className="flex md:grid md:grid-cols-2 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          
          {/* On Mobile: Flatten all into horizontal cards | Desktop: Left Column */}
          <div className="contents md:block space-y-0 md:space-y-6">
            {col1.map((card, idx) => (
              <div
                key={card.id}
                className="w-[82vw] sm:w-[340px] md:w-auto shrink-0 snap-center"
              >
                <ScrollSlideIn direction="left" distance={40} delay={idx * 0.05} className="h-full">
                  <TestimonialCard card={card} />
                </ScrollSlideIn>
              </div>
            ))}
          </div>

          {/* Desktop Right Column */}
          <div className="contents md:block space-y-0 md:space-y-6">
            {col2.map((card, idx) => (
              <div
                key={card.id}
                className="w-[82vw] sm:w-[340px] md:w-auto shrink-0 snap-center"
              >
                <ScrollSlideIn direction="right" distance={40} delay={idx * 0.05} className="h-full">
                  <TestimonialCard card={card} />
                </ScrollSlideIn>
              </div>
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
      className={`p-5 sm:p-7 rounded-3xl border-2 transition-all duration-300 hover:shadow-lg h-full flex flex-col justify-between ${
        isPartner
          ? 'bg-zinc-50 border-black'
          : 'bg-white border-black/10 hover:border-black'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 sm:w-11 h-10 sm:h-11 rounded-2xl text-white font-heading font-black text-xs sm:text-sm flex items-center justify-center shadow-md shrink-0 ${card.avatarBg}`}
            >
              {card.avatar}
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h4 className="font-heading font-black text-sm sm:text-base text-ink">
                  {card.name}
                </h4>
                {!card.isPlaceholder && (
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.2 rounded-full flex items-center gap-0.5">
                    <CheckCircle2 className="w-2.5 h-2.5 text-emerald-600" />
                    Verified
                  </span>
                )}
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-500 font-medium">
                {card.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-0.5 text-amber-400 shrink-0">
            {[...Array(card.rating)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current" />
            ))}
          </div>
        </div>

        {card.earningsHighlight && (
          <div className="mt-3.5 p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 flex items-center gap-1.5 text-[11px] font-bold">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>{card.earningsHighlight}</span>
          </div>
        )}

        <p className="mt-3 text-xs sm:text-sm text-zinc-700 leading-relaxed font-normal">
          "{card.quote}"
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[10px] text-zinc-400">
        <span>{card.location}</span>
        <span className="font-mono text-zinc-400 uppercase">{card.source}</span>
      </div>
    </div>
  );
}
