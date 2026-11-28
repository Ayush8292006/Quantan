import React from 'react';
import { motion } from 'framer-motion';
import { Award, Shield, CheckCircle } from 'lucide-react';
import { TRUSTED_CAMPUSES } from '../data/testimonials';

const MEDIA_MENTIONS = [
  { name: 'YourStory', tagline: 'Spotlight on Smart Campus Hardware' },
  { name: 'Inc42', tagline: 'The Next Wave of Physical IoT Startups' },
  { name: 'Startup India', tagline: 'DPIIT Recognised Innovation' },
  { name: 'Daily Pioneer', tagline: 'Modernizing Public Printing Utilities' }
];

export default function TrustBarSection() {
  return (
    <section className="py-14 bg-white border-b border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-2 mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
            Deployed on premier institutes & student hubs
          </p>
          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-ink">
            Trusted by 50,000+ Students & Campus Administrators
          </h3>
        </div>

        {/* Campuses Marquee */}
        <div className="relative w-full overflow-hidden py-3">
          {/* Subtle gradient fades on edges */}
          <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

          <div className="flex shrink-0 animate-marquee items-center gap-6 whitespace-nowrap">
            {TRUSTED_CAMPUSES.concat(TRUSTED_CAMPUSES).map((campus, idx) => (
              <div
                key={idx}
                className="group flex items-center gap-3 px-5 py-3 rounded-2xl bg-mist border-2 border-black/5 hover:border-black transition-all duration-300 hover:shadow-md cursor-default"
              >
                <div className="w-10 h-10 rounded-xl bg-ink text-white font-heading font-black text-xs flex items-center justify-center shrink-0 group-hover:bg-gradient-to-br group-hover:from-q-orange group-hover:to-q-pink transition-colors">
                  {campus.initials}
                </div>
                <div className="text-left">
                  <p className="font-heading font-bold text-sm text-ink group-hover:text-q-blue transition-colors">
                    {campus.name}
                  </p>
                  <p className="text-[11px] text-zinc-400 font-medium">
                    {campus.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Mentions & Certifications Bar */}
        <div className="mt-10 pt-8 border-t border-black/5 flex flex-wrap items-center justify-center gap-8 text-center text-xs text-zinc-500 font-medium">
          <span className="flex items-center gap-1.5 text-zinc-700 font-bold">
            <Award className="w-4 h-4 text-q-orange" />
            <span>ISO 9001:2015 Hardware Certified</span>
          </span>
          <span className="flex items-center gap-1.5 text-zinc-700 font-bold">
            <Shield className="w-4 h-4 text-q-cyan" />
            <span>DPDP Act 2023 Compliant (Encrypted Zero-Knowledge)</span>
          </span>
          <span className="flex items-center gap-1.5 text-zinc-700 font-bold">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>Make In India Initiative</span>
          </span>
        </div>
      </div>
    </section>
  );
}
