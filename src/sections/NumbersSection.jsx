import React from 'react';
import { motion } from 'framer-motion';
import StatCounter from '../components/StatCounter';
import { STATS } from '../data/stats';
import WaveDivider from '../components/WaveDivider';

export default function NumbersSection() {
  return (
    <section className="relative py-24 md:py-32 bg-[#0B1B3A] text-white overflow-hidden">
      {/* Background radial highlights */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(255,46,138,0.12)_0%,rgba(14,165,233,0.08)_50%,transparent_75%)] pointer-events-none blur-3xl" />
      <div className="absolute top-0 right-10 w-96 h-96 bg-q-purple/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-q-cyan border border-white/15"
          >
            <span className="w-2 h-2 rounded-full bg-q-cyan animate-ping" />
            <span>High-Capacity Network Performance</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-tight"
          >
            Numbers that Build <span className="text-gradient">Ironclad Trust.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-base sm:text-lg leading-relaxed"
          >
            From college corridors to high-court complexes, Quantan machines are printing around the clock with zero downtime.
          </motion.p>
        </div>

        {/* Big Numbers Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {STATS.metrics.map((metric, idx) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="p-8 rounded-3xl bg-white/[0.04] border-2 border-white/10 hover:border-white/25 transition-all duration-300 backdrop-blur-md group hover:bg-white/[0.07]"
            >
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

              {metric.isPlaceholder && (
                <div className="mt-4 pt-3 border-t border-white/10">
                  <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                    Client Configurable in stats.js
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Uptime Guarantee SLA Badge */}
        <div className="mt-16 p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
            <span className="font-heading font-bold text-sm sm:text-base text-white">
              Industrial IoT Telemetry Active Across All Cities
            </span>
          </div>
          <span className="text-xs text-zinc-400 font-mono">
            Automated remote watchdog • 4G multi-carrier failover
          </span>
        </div>

      </div>
    </section>
  );
}
