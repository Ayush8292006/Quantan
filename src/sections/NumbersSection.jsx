import React from 'react';
import StatCounter from '../components/StatCounter';
import { STATS } from '../data/stats';
import SectionHeading from '../components/SectionHeading';
import { ScrollSlideIn } from '../components/ScrollAnimations';

export default function NumbersSection() {
  return (
    <section className="relative py-20 md:py-32 bg-[#0B1B3A] text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="High-Capacity Performance"
          title="Numbers that Build"
          gradientWord="Ironclad Trust."
          subtitle="From engineering colleges to high-court complexes, Quantan machines are printing around the clock with zero downtime."
          align="center"
          isDark={true}
          className="mb-10 sm:mb-16"
        />

        {/* Mobile Swipe Notice */}
        <div className="flex md:hidden items-center justify-between mb-3 text-xs font-bold text-zinc-400 px-1">
          <span>Swipe metrics horizontally →</span>
          <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full font-mono">6 Metrics</span>
        </div>

        {/* Mobile: Horizontal Snap Slider | Desktop: 3-Column Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 overflow-x-auto md:overflow-visible pb-4 md:pb-0 scrollbar-none snap-x snap-mandatory -mx-4 px-4 md:mx-0 md:px-0">
          {STATS.metrics.map((metric, idx) => (
            <div
              key={metric.id}
              className="w-[78vw] sm:w-[320px] md:w-auto shrink-0 snap-center"
            >
              <ScrollSlideIn
                direction={idx % 2 === 0 ? 'left' : 'right'}
                distance={50}
                delay={idx * 0.04}
                duration={0.6}
                className="h-full"
              >
                <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.04] border-2 border-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-md group hover:bg-white/[0.08] h-full flex flex-col justify-between">
                  <div>
                    <div className="text-3xl sm:text-4xl lg:text-5xl font-black font-heading text-gradient">
                      <StatCounter
                        end={metric.value}
                        prefix={metric.prefix || ''}
                        suffix={metric.suffix || ''}
                        decimals={metric.decimals || 0}
                      />
                    </div>

                    <h3 className="mt-3 font-heading font-bold text-base sm:text-lg text-white group-hover:text-q-cyan transition-colors">
                      {metric.label}
                    </h3>

                    <p className="mt-1.5 text-xs text-zinc-400 leading-relaxed">
                      {metric.subtext}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-500 font-mono uppercase">
                    <span>Verified Telemetry</span>
                    <span className="text-emerald-400 font-bold">● Active Node</span>
                  </div>
                </div>
              </ScrollSlideIn>
            </div>
          ))}
        </div>

        {/* Uptime Guarantee SLA Badge */}
        <ScrollSlideIn direction="up" distance={30} delay={0.15} className="mt-10 sm:mt-14">
          <div className="p-5 sm:p-6 rounded-2xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-heading font-bold text-xs sm:text-sm text-white">
                Industrial IoT Telemetry Active Across All Cities
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 font-mono">
              Automated remote watchdog • 4G multi-carrier failover
            </span>
          </div>
        </ScrollSlideIn>

      </div>
    </section>
  );
}
