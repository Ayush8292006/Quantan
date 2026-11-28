import React, { useState } from 'react';
import { Check, X, Trophy, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { ScrollSlideIn } from '../components/ScrollAnimations';

const COMPARISON_DATA = [
  {
    feature: 'App Download Required?',
    quantan: 'No (Instant Web QR Drop)',
    qwikprint: 'Requires Mobile App',
    printbuddy: 'Requires App Download',
    xerox: 'WhatsApp file to stranger',
  },
  {
    feature: 'Laser Printing Speed',
    quantan: '40 PPM (1.5s / sheet)',
    qwikprint: '18 - 22 PPM',
    printbuddy: '15 - 20 PPM',
    xerox: 'Slow manual queuing',
  },
  {
    feature: 'Paper Tray Capacity',
    quantan: '1,300 - 2,500 Sheets',
    qwikprint: '250 - 500 Sheets',
    printbuddy: '350 Sheets',
    xerox: 'Manual sheet feed',
  },
  {
    feature: 'File Privacy & Auto-Shred',
    quantan: '10-Min Zero-Knowledge Shred',
    qwikprint: 'Cloud stored account',
    printbuddy: 'Basic storage',
    xerox: 'Saved on PC downloads folder',
  },
  {
    feature: 'UPI Payment & Refund',
    quantan: 'Dynamic QR + Auto 15m Refund',
    qwikprint: 'Wallet / UPI (manual refund)',
    printbuddy: 'Standard gateway',
    xerox: 'Exact cash change hassle',
  },
  {
    feature: 'Operating Cost (B/W)',
    quantan: '₹0.61 - ₹0.63 / page',
    qwikprint: '₹0.95 - ₹1.20 / page',
    printbuddy: '₹1.10 / page',
    xerox: '₹1.50 - ₹2.00 cost',
  },
  {
    feature: 'Partner Revenue Share',
    quantan: 'Keep 100% of Revenue',
    qwikprint: 'High platform commission',
    printbuddy: 'Franchise royalty fee',
    xerox: '100% high manual labor',
  },
  {
    feature: 'Power Consumption',
    quantan: '12W Standby / 85W Active',
    qwikprint: '35W Standby',
    printbuddy: '30W Standby',
    xerox: '350W+ heavy power suck',
  },
];

export default function CompetitorCompareSection() {
  return (
    <section id="compare" className="py-16 md:py-28 bg-white border-b border-black/10 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading with Typewriter */}
        <SectionHeading
          badge="Market Leadership"
          title="Engineered to Outperform Every"
          gradientWord="Alternative."
          subtitle="Compare Quantan head-to-head with competitor kiosks like QwikPrint, PrintBuddy, and traditional photocopy shops across speed, security, and partner margins."
          align="center"
          className="mb-8 sm:mb-14"
        />

        {/* Highlight Winner Card Banner */}
        <ScrollSlideIn direction="left" distance={50} duration={0.6} className="mb-6 sm:mb-10">
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-q-orange/10 via-q-pink/10 to-q-purple/10 border-2 border-black/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-q-orange to-q-pink text-white flex items-center justify-center shrink-0 shadow-md">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-heading font-black text-sm sm:text-base text-ink">
                  #1 Rated Printing ATM in India for Campuses & Partners
                </h4>
                <p className="text-xs text-zinc-600">
                  2x faster prints, 4x larger paper capacity, and 100% zero-knowledge file encryption.
                </p>
              </div>
            </div>

            <Link to="/store" className="shrink-0 w-full sm:w-auto">
              <span className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-ink text-white font-heading font-black text-xs hover:bg-black transition-all shadow-md">
                <span>Order Quantan ATM</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </ScrollSlideIn>

        {/* Desktop Comparison Table (Hidden on Mobile) */}
        <ScrollSlideIn direction="right" distance={70} duration={0.7} className="hidden md:block">
          <div className="rounded-3xl border-2 border-black shadow-md overflow-hidden bg-white">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b-2 border-black bg-zinc-50">
                  <th className="py-5 px-6 font-heading font-black text-xs uppercase tracking-wider text-zinc-500 w-[28%]">
                    Feature / Capability
                  </th>
                  
                  <th className="py-5 px-6 font-heading font-black text-sm text-white bg-ink w-[26%] relative">
                    <div className="flex items-center justify-between">
                      <span className="text-gradient text-base font-black">QUANTAN PRO</span>
                      <span className="text-[10px] bg-gradient-to-r from-q-orange to-q-pink text-white font-black px-2 py-0.5 rounded-full uppercase">
                        WINNER ★
                      </span>
                    </div>
                  </th>

                  <th className="py-5 px-5 font-heading font-black text-xs text-zinc-700 w-[16%]">
                    QwikPrint
                  </th>
                  <th className="py-5 px-5 font-heading font-black text-xs text-zinc-700 w-[15%]">
                    PrintBuddy
                  </th>
                  <th className="py-5 px-5 font-heading font-black text-xs text-zinc-700 w-[15%]">
                    Usual Xerox Shop
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-black/10 text-xs sm:text-sm">
                {COMPARISON_DATA.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50/70 transition-colors">
                    <td className="py-4 px-6 font-bold text-zinc-800">
                      {row.feature}
                    </td>

                    <td className="py-4 px-6 font-black text-ink bg-zinc-50/80 border-x-2 border-black/15">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </span>
                        <span className="text-ink font-heading font-black">
                          {row.quantan}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-5 text-zinc-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                          <X className="w-3 h-3" />
                        </span>
                        <span>{row.qwikprint}</span>
                      </div>
                    </td>

                    <td className="py-4 px-5 text-zinc-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                          <X className="w-3 h-3" />
                        </span>
                        <span>{row.printbuddy}</span>
                      </div>
                    </td>

                    <td className="py-4 px-5 text-zinc-500 font-medium">
                      <div className="flex items-center gap-1.5">
                        <span className="w-4 h-4 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                          <X className="w-3 h-3" />
                        </span>
                        <span>{row.xerox}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollSlideIn>

        {/* Mobile: Horizontal Swipeable Card Deck (Eliminates long vertical stack!) */}
        <div className="md:hidden">
          <div className="flex items-center justify-between mb-3 text-xs font-bold text-zinc-500 px-1">
            <span>Swipe comparison cards horizontally →</span>
            <span className="text-[10px] bg-black/5 px-2 py-0.5 rounded-full font-mono">8 Specs</span>
          </div>

          <div className="flex overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory gap-4 -mx-4 px-4">
            {COMPARISON_DATA.map((item, idx) => (
              <div
                key={idx}
                className="w-[82vw] sm:w-[320px] shrink-0 snap-center p-5 rounded-3xl bg-white border-2 border-black shadow-sm space-y-3.5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between pb-2 border-b border-black/10">
                    <span className="text-[10px] font-mono text-zinc-400">Spec #{idx + 1}</span>
                    <span className="text-[9px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      Quantan Wins
                    </span>
                  </div>

                  <h4 className="font-heading font-black text-sm text-ink mt-2">
                    {item.feature}
                  </h4>

                  {/* Quantan Result (Highlighted card) */}
                  <div className="mt-3 p-3.5 rounded-2xl bg-zinc-900 text-white border-2 border-black flex items-center justify-between">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-q-cyan block">Quantan Pro</span>
                      <span className="text-xs font-black text-white">{item.quantan}</span>
                    </div>
                    <Check className="w-4 h-4 text-emerald-400 stroke-[3] shrink-0 ml-2" />
                  </div>
                </div>

                {/* Competitors Summary */}
                <div className="grid grid-cols-2 gap-2 text-[10px] text-zinc-500 pt-1">
                  <div className="p-2 rounded-xl bg-zinc-50 border border-zinc-200">
                    <span className="font-bold block text-zinc-700">QwikPrint:</span>
                    <span className="text-zinc-500">{item.qwikprint}</span>
                  </div>
                  <div className="p-2 rounded-xl bg-zinc-50 border border-zinc-200">
                    <span className="font-bold block text-zinc-700">PrintBuddy:</span>
                    <span className="text-zinc-500">{item.printbuddy}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
