import React from 'react';
import StatCounter from '../components/StatCounter';
import { STATS } from '../data/stats';
import SectionHeading from '../components/SectionHeading';
import { ScrollSlideIn } from '../components/ScrollAnimations';

export default function NumbersSection() {
  return (
    <section className="relative py-24 md:py-32 bg-[#0B1B3A] text-white overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="High-Capacity Performance"
          title="Numbers that Build"
          gradientWord="Ironclad Trust."
          subtitle="From engineering colleges to high-court complexes, Quantan machines are printing around the clock with zero downtime."
          align="center"
          isDark={true}
          className="mb-16 sm:mb-20"
        />

        {/* Big Numbers Grid Sliding from Alternating Left & Right */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {STATS.metrics.map((metric, idx) => (
            <ScrollSlideIn
              key={metric.id}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              distance={60}
              delay={idx * 0.05}
              duration={0.6}
            >
              <div className="p-8 rounded-3xl bg-white/[0.04] border-2 border-white/10 hover:border-white/30 transition-all duration-300 backdrop-blur-md group hover:bg-white/[0.08] h-full flex flex-col justify-between">
                <div>
                  <div className="text-4xl sm:text-5xl lg:text-6xl font-black font-heading text-gradient">
                    <StatCounter
                      end={metric.value}
                      prefix={metric.prefix || ''}
                      suffix={metric.suffix || ''}
                      decimals={metric.decimals || 0}
                    />
                  </div>

                  <h3 className="mt-4 font-heading font-bold text-lg sm:text-xl text-white group-hover:text-q-cyan transition-colors">
                    {metric.label}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    {metric.subtext}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-zinc-500 font-mono uppercase">
                  <span>Verified Telemetry</span>
                  <span className="text-emerald-400 font-bold">Live Node</span>
                </div>
              </div>
            </ScrollSlideIn>
          ))}
        </div>

        {/* Uptime Guarantee SLA Badge Sliding from Bottom */}
        <ScrollSlideIn direction="up" distance={40} delay={0.2} className="mt-14">
          <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
            <div className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <span className="font-heading font-bold text-sm sm:text-base text-white">
                Industrial IoT Telemetry Active Across All Cities
              </span>
            </div>
            <span className="text-xs text-zinc-400 font-mono">
              Automated remote watchdog • 4G multi-carrier failover
            </span>
          </div>
        </ScrollSlideIn>

      </div>
    </section>
  );
}
