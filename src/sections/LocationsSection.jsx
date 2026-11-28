import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, ExternalLink, CheckCircle, Search, Building2, Compass } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { KIOSK_CITIES, KIOSK_LOCATIONS, USE_CASES } from '../data/kiosks';

export default function LocationsSection() {
  const [selectedCity, setSelectedCity] = useState('all');
  const [activeKiosk, setActiveKiosk] = useState(KIOSK_LOCATIONS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredKiosks = KIOSK_LOCATIONS.filter((k) => {
    const matchesCity = selectedCity === 'all' || k.city === selectedCity;
    const matchesSearch =
      k.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.area.toLowerCase().includes(searchQuery.toLowerCase()) ||
      k.cityName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCity && matchesSearch;
  });

  return (
    <section id="locations" className="py-20 md:py-28 bg-mist/60 border-b border-black/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <SectionHeading
          badge="Live Kiosk Network"
          title="Where You'll Find"
          gradientWord="India's Print ATM."
          subtitle="Explore our active installations in premier universities, engineering colleges, girls hostels, and commercial hubs across India."
          align="center"
          className="mb-16"
        />

        {/* Use Cases Horizontal Scroll Cards */}
        <div className="mb-20">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-heading font-black text-xl text-ink">
              Where Quantan Fits in Campus & Urban Infrastructure
            </h3>
            <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider hidden sm:inline">
              Scroll horizontally →
            </span>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-none snap-x snap-mandatory">
            {USE_CASES.map((useCase, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="w-80 sm:w-96 shrink-0 snap-start p-6 rounded-3xl bg-white border-2 border-black shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 rounded-2xl overflow-hidden mb-5 relative">
                    <img
                      src={useCase.image}
                      alt={useCase.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider text-ink border border-black/10">
                      {useCase.tag}
                    </div>
                  </div>

                  <h4 className="font-heading font-black text-lg text-ink">
                    {useCase.title}
                  </h4>
                  <p className="text-xs font-bold text-q-pink mt-1">
                    {useCase.subtitle}
                  </p>
                  <p className="mt-2 text-xs text-zinc-600 leading-relaxed">
                    {useCase.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Interactive India Map & Kiosk Directory */}
        <div className="bg-white rounded-3xl border-2 border-black shadow-xl p-6 sm:p-10">
          
          {/* Header Controls */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-black/10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-q-blue">
                Live ATM Locator
              </span>
              <h3 className="font-heading font-black text-2xl text-ink">
                Find Your Nearest Quantan Kiosk
              </h3>
            </div>

            {/* City Filter Pills */}
            <div className="flex flex-wrap gap-2">
              {KIOSK_CITIES.map((city) => (
                <button
                  key={city.id}
                  onClick={() => setSelectedCity(city.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                    selectedCity === city.id
                      ? 'bg-ink text-white shadow-md'
                      : 'bg-mist text-zinc-600 hover:bg-zinc-200'
                  }`}
                >
                  {city.name}
                </button>
              ))}
            </div>
          </div>

          {/* Map + Kiosk List Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-8 items-start">
            
            {/* Left: Interactive India SVG Map Visual */}
            <div className="lg:col-span-6 bg-ink rounded-3xl p-6 text-white relative overflow-hidden flex flex-col justify-between min-h-[420px]">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="text-xs font-mono font-bold text-q-cyan flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  India IoT Node Mesh
                </span>
                <span className="text-xs text-zinc-400">Click a node to view</span>
              </div>

              {/* Simplified India SVG Map Illustration with glowing city nodes */}
              <div className="relative my-auto flex items-center justify-center py-6">
                <svg
                  viewBox="0 0 500 560"
                  className="w-full max-w-[360px] h-auto drop-shadow-[0_0_25px_rgba(34,195,238,0.2)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Stylized India Landmass Outline */}
                  <path
                    d="M 220 50 Q 250 30 280 60 L 320 100 Q 380 130 390 180 L 360 210 Q 420 220 440 250 L 400 270 Q 370 300 340 320 L 330 380 Q 300 450 250 520 Q 240 540 230 520 Q 180 430 160 360 L 140 310 Q 90 260 90 230 L 130 200 Q 150 150 170 120 Z"
                    fill="rgba(255, 255, 255, 0.05)"
                    stroke="rgba(255, 255, 255, 0.2)"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />

                  {/* Connective Glowing Network Lines */}
                  <line x1="170" y1="120" x2="160" y2="330" stroke="rgba(14, 165, 233, 0.4)" strokeWidth="1.5" />
                  <line x1="160" y1="330" x2="175" y2="360" stroke="rgba(255, 46, 138, 0.4)" strokeWidth="1.5" />
                  <line x1="175" y1="360" x2="220" y2="440" stroke="rgba(192, 38, 211, 0.4)" strokeWidth="1.5" />
                  <line x1="175" y1="360" x2="250" y2="370" stroke="rgba(255, 138, 0, 0.4)" strokeWidth="1.5" />

                  {/* Node: Delhi */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => setSelectedCity('delhi')}
                  >
                    <circle cx="215" cy="145" r="9" fill="#0EA5E9" fillOpacity="0.4" className="animate-ping" />
                    <circle cx="215" cy="145" r="5" fill="#0EA5E9" />
                    <text x="228" y="149" fill="#ffffff" fontSize="11" fontWeight="bold">Delhi NCR</text>
                  </g>

                  {/* Node: Ahmedabad */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => setSelectedCity('ahmedabad')}
                  >
                    <circle cx="150" cy="275" r="8" fill="#FF8A00" fillOpacity="0.4" className="animate-ping" />
                    <circle cx="150" cy="275" r="4.5" fill="#FF8A00" />
                    <text x="75" y="278" fill="#ffffff" fontSize="10" fontWeight="bold">Ahmedabad</text>
                  </g>

                  {/* Node: Mumbai */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => setSelectedCity('mumbai')}
                  >
                    <circle cx="160" cy="335" r="9" fill="#FF2E8A" fillOpacity="0.4" className="animate-ping" />
                    <circle cx="160" cy="335" r="5" fill="#FF2E8A" />
                    <text x="98" y="338" fill="#ffffff" fontSize="11" fontWeight="bold">Mumbai</text>
                  </g>

                  {/* Node: Pune (Headquarters & Hub) */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => setSelectedCity('pune')}
                  >
                    <circle cx="178" cy="360" r="12" fill="#C026D3" fillOpacity="0.5" className="animate-ping" />
                    <circle cx="178" cy="360" r="6" fill="#C026D3" stroke="#fff" strokeWidth="1.5" />
                    <text x="195" y="364" fill="#22C3EE" fontSize="12" fontWeight="black">Pune (HQ)</text>
                  </g>

                  {/* Node: Hyderabad */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => setSelectedCity('hyderabad')}
                  >
                    <circle cx="235" cy="370" r="8" fill="#22C3EE" fillOpacity="0.4" className="animate-ping" />
                    <circle cx="235" cy="370" r="4.5" fill="#22C3EE" />
                    <text x="248" y="374" fill="#ffffff" fontSize="10" fontWeight="bold">Hyderabad</text>
                  </g>

                  {/* Node: Bengaluru */}
                  <g
                    className="cursor-pointer group"
                    onClick={() => setSelectedCity('bengaluru')}
                  >
                    <circle cx="215" cy="440" r="9" fill="#7C3AED" fillOpacity="0.4" className="animate-ping" />
                    <circle cx="215" cy="440" r="5" fill="#7C3AED" />
                    <text x="230" y="444" fill="#ffffff" fontSize="11" fontWeight="bold">Bengaluru</text>
                  </g>
                </svg>
              </div>

              {/* Bottom Map Legend */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400">
                <span>🟢 High Volume Campus ATM</span>
                <span className="text-q-cyan font-bold">100% Active Uptime</span>
              </div>
            </div>

            {/* Right: Kiosks Directory Cards */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Showing {filteredKiosks.length} Live ATMs
                </span>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent('Quantan Print Kiosk ' + selectedCity)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-q-blue hover:underline flex items-center gap-1"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="max-h-[460px] overflow-y-auto space-y-3 pr-1">
                {filteredKiosks.map((kiosk) => (
                  <div
                    key={kiosk.id}
                    onClick={() => setActiveKiosk(kiosk)}
                    className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                      activeKiosk.id === kiosk.id
                        ? 'bg-mist border-black shadow-md'
                        : 'bg-white border-black/10 hover:border-black/30'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-heading font-black text-base text-ink">
                            {kiosk.name}
                          </h4>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            {kiosk.status}
                          </span>
                        </div>
                        <p className="text-xs text-zinc-500 mt-1 font-medium">
                          {kiosk.area}
                        </p>
                        <p className="text-[11px] text-zinc-400 mt-1">
                          {kiosk.address}
                        </p>
                      </div>

                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(kiosk.name + ' ' + kiosk.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="p-2 rounded-xl bg-ink text-white hover:bg-q-blue transition-colors shrink-0"
                        title="Get Directions"
                      >
                        <Navigation className="w-4 h-4" />
                      </a>
                    </div>

                    <div className="mt-3 pt-2 border-t border-black/5 flex items-center justify-between text-[11px] text-zinc-500 font-medium">
                      <span>Model: <strong>{kiosk.model}</strong></span>
                      <span className="text-emerald-600 font-bold">Paper: {kiosk.paperLevel}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
