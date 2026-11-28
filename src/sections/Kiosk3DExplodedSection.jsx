import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Cpu, Layers, Zap, Check, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const ARCHITECTURE_LAYERS = [
  {
    id: 'chassis',
    name: '01. Heavy-Duty Steel Monocoque Shell',
    badge: 'Chassis & Enclosure',
    tagline: '2.0mm Cold-Rolled Carbon Steel with Industrial RAL Powder Coating',
    specs: [
      { label: 'Tensile Strength', val: '450 MPa Industrial Grade' },
      { label: 'Security Locks', val: 'Dual Radial Pin Tumbler Keyways' },
      { label: 'Environmental Rating', val: 'Dust-Sealed Internal Baffles' },
      { label: 'Floor Mount', val: 'Heavy Anchor Plate Ready' },
    ],
    desc: 'Engineered to withstand heavy campus foot traffic and accidental knocks. The monocoque unibody conceals all fasteners, hinges, and cables internally.',
    visualOffset: 'translate-y-0',
    color: '#0EA5E9',
  },
  {
    id: 'engine',
    name: '02. 40 PPM Commercial Laser Engine',
    badge: 'Precision Printing Unit',
    tagline: 'High-Speed Micro-Laser Optical Raster Engine with Instant Fuser',
    specs: [
      { label: 'Print Resolution', val: '1200 x 1200 DPI Laser Crisp' },
      { label: 'Duplex Engine', val: 'Automated Hardware Reversing Path' },
      { label: 'First Page Out', val: '<6.5 Seconds from Sleep' },
      { label: 'Toner Life', val: '12,000 Sheets High-Yield' },
    ],
    desc: 'Industrial duty cycle rated for 50,000 pages/month. High-efficiency ceramic heating element reaches 190°C fuser temp in 1.2 seconds for rapid turnaround.',
    visualOffset: '-translate-y-6',
    color: '#FF2E8A',
  },
  {
    id: 'paper',
    name: '03. Dual 1,300-Sheet Paper Cassette',
    badge: 'High-Volume Feeder',
    tagline: 'Dual Independently Monitored Steel Drawers for A4 75-80 GSM',
    specs: [
      { label: 'Tray 1 Capacity', val: '500 Sheets (Standard Cassette)' },
      { label: 'Tray 2 Capacity', val: '800 Sheets (High-Capacity Feeder)' },
      { label: 'Sensor Array', val: 'Infrared Paper-Level Gauges' },
      { label: 'Jam Prevention', val: 'Reverse Roller Separation' },
    ],
    desc: 'Eliminates the daily refill bottleneck. Continuous multi-sheet feed with automated optical sensors that detect humidity and paper curl before entry.',
    visualOffset: '-translate-y-12',
    color: '#C026D3',
  },
  {
    id: 'iot',
    name: '04. IoT Gateway & Telemetry Soundbox',
    badge: 'Cloud Intelligence',
    tagline: 'Dedicated Linux Controller with Dual 4G LTE Auto-Failover',
    specs: [
      { label: 'Connectivity', val: '4G LTE + Wi-Fi 6 + Gigabit LAN' },
      { label: 'Data Encryption', val: '256-Bit TLS Hardware Crypto' },
      { label: 'Audio Feedback', val: 'Dual 3W Soundbox Transducers' },
      { label: 'Refund System', val: 'Autonomous 15-Min Reverse UPI' },
    ],
    desc: 'The brains of the Print ATM. Communicates real-time telemetry every 5 seconds to the Quantan Cloud, verifying paper levels, voltage, toner, and UPI receipts.',
    visualOffset: '-translate-y-18',
    color: '#FF8A00',
  },
];

export default function Kiosk3DExplodedSection() {
  const [selectedLayer, setSelectedLayer] = useState(ARCHITECTURE_LAYERS[0]);

  return (
    <section className="py-24 md:py-32 bg-[#0B1B3A] text-white overflow-hidden relative border-y-2 border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <SectionHeading
          badge="3D Hardware Architecture"
          title="Engineered from Inside Out."
          gradientWord="Built to Last."
          subtitle="Explore the precision mechanical, optical, and IoT layers that power 99.9% uptime across Indian campuses."
          align="center"
          isDark={true}
          className="mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: 3D Layer Stack Interactive Diagram */}
          <div className="lg:col-span-6 flex flex-col items-center justify-center">
            <div className="relative w-full max-w-md h-[460px] flex flex-col justify-center items-center perspective-[1200px]">
              
              {/* Stacked 3D Isometric Physical Layer Slabs */}
              {ARCHITECTURE_LAYERS.map((layer, idx) => {
                const isSelected = selectedLayer.id === layer.id;
                // Calculate 3D isometric offset
                const zIndex = ARCHITECTURE_LAYERS.length - idx;
                const translateY = isSelected ? -30 - idx * 20 : -idx * 28;
                const translateZ = isSelected ? 40 : -idx * 15;

                return (
                  <motion.div
                    key={layer.id}
                    onClick={() => setSelectedLayer(layer)}
                    animate={{
                      y: translateY,
                      z: translateZ,
                      scale: isSelected ? 1.05 : 0.95,
                      rotateX: 45,
                      rotateZ: -25,
                    }}
                    transition={{ type: 'spring', damping: 20, stiffness: 180 }}
                    className={`absolute w-72 sm:w-84 h-28 rounded-2xl border-2 transition-all cursor-pointer p-4 flex items-center justify-between shadow-2xl backdrop-blur-md ${
                      isSelected
                        ? 'bg-white/20 border-white shadow-[0_20px_40px_rgba(255,46,138,0.3)]'
                        : 'bg-white/5 border-white/15 hover:border-white/40'
                    }`}
                    style={{ zIndex }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center font-heading font-black text-xs text-white shadow-md"
                        style={{ backgroundColor: layer.color }}
                      >
                        0{idx + 1}
                      </div>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 block">
                          {layer.badge}
                        </span>
                        <h4 className="font-heading font-black text-sm text-white">
                          {layer.name.split('.')[1]}
                        </h4>
                      </div>
                    </div>

                    <div
                      className={`w-3 h-3 rounded-full ${
                        isSelected ? 'bg-emerald-400 animate-ping' : 'bg-white/20'
                      }`}
                    />
                  </motion.div>
                );
              })}

              {/* Bottom Grounding Grid */}
              <div
                className="absolute -bottom-8 w-80 h-32 border border-white/10 rounded-3xl"
                style={{
                  transform: 'rotateX(60deg) rotateZ(-25deg)',
                  backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.15) 1px, transparent 1px)',
                  backgroundSize: '16px 16px',
                }}
              />
            </div>

            <p className="text-xs text-zinc-400 mt-2 font-mono">
              Click any 3D layer above to inspect engineering specs
            </p>
          </div>

          {/* Right: Selected Layer Blueprint Deep-Dive */}
          <div className="lg:col-span-6 bg-white/[0.05] border-2 border-white/15 rounded-3xl p-8 backdrop-blur-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedLayer.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider text-white"
                      style={{ backgroundColor: selectedLayer.color }}
                    >
                      {selectedLayer.badge}
                    </span>
                    <span className="text-xs font-mono text-zinc-400">Spec #QT-MOD-0{selectedLayer.id}</span>
                  </div>

                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-white mt-3">
                    {selectedLayer.name}
                  </h3>
                  <p className="text-sm font-semibold text-q-cyan mt-1">
                    {selectedLayer.tagline}
                  </p>
                </div>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {selectedLayer.desc}
                </p>

                {/* Technical Specifications Grid */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {selectedLayer.specs.map((spec, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                      <span className="text-[10px] uppercase font-bold text-zinc-400 block">
                        {spec.label}
                      </span>
                      <span className="font-heading font-bold text-xs sm:text-sm text-white mt-0.5 block">
                        {spec.val}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-bold">
                    <Check className="w-4 h-4" />
                    <span>ISO 9001:2015 Tested Component</span>
                  </span>
                  <span>10-Year Lifecycle</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
