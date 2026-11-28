import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, DollarSign, Laptop, Activity, Zap, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import GradientButton from '../components/GradientButton';

export default function EarnWithQuantanSection() {
  // ROI Calculator State
  const [model, setModel] = useState('pro'); // 'spark', 'pro', 'ultra'
  const [printsPerDay, setPrintsPerDay] = useState(350);
  const [colorRatio, setColorRatio] = useState(25); // percentage colour
  const [bwPrice, setBwPrice] = useState(3.5); // INR per page
  const [colorPrice, setColorPrice] = useState(12.0); // INR per page

  // Machine cost & consumables
  const machineCosts = {
    spark: { price: 139999, bwCost: 0.61, colorCost: 0, platformFee: 0 },
    pro: { price: 179999, bwCost: 0.62, colorCost: 0.95, platformFee: 0 },
    ultra: { price: 249999, bwCost: 0.58, colorCost: 0.88, platformFee: 0 },
  };

  const currentCfg = machineCosts[model];

  // Mathematical Calculations
  const daysInMonth = 30;
  const monthlyTotalPrints = printsPerDay * daysInMonth;
  const monthlyColorPrints = model === 'spark' ? 0 : Math.round(monthlyTotalPrints * (colorRatio / 100));
  const monthlyBwPrints = monthlyTotalPrints - monthlyColorPrints;

  // Monthly Revenue
  const monthlyRevenue = Math.round(
    monthlyBwPrints * bwPrice + monthlyColorPrints * colorPrice
  );

  // Monthly Operating Costs (Paper + Toner + Electricity ₹80)
  const monthlyPaperTonerCost = Math.round(
    monthlyBwPrints * currentCfg.bwCost + monthlyColorPrints * currentCfg.colorCost
  );
  const monthlyElectricity = 120; // INR
  const totalMonthlyCost = monthlyPaperTonerCost + monthlyElectricity + currentCfg.platformFee;

  // Net Profit & Payback
  const monthlyNetProfit = Math.max(0, monthlyRevenue - totalMonthlyCost);
  const paybackMonths = monthlyNetProfit > 0 ? (currentCfg.price / monthlyNetProfit).toFixed(1) : '—';
  const annualProfit = monthlyNetProfit * 12;

  return (
    <section className="py-20 md:py-28 bg-[#0B1B3A] text-white overflow-hidden relative">
      {/* Background radial glows */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-q-pink/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-q-purple/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <SectionHeading
          badge="High-Margin Hardware Business"
          title="Own a Print ATM. Keep"
          gradientWord="100% of Print Revenue."
          subtitle="Transform 3 square feet of idle lobby or store space into an automated cash-generating utility. Calculate your exact monthly earnings below."
          align="center"
          isDark={true}
          className="mb-16"
        />

        {/* ROI Calculator + Dashboard Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive ROI Calculator */}
          <div className="lg:col-span-7 bg-white/[0.05] border-2 border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-md">
            
            {/* Header & Model Selector Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-q-cyan">
                  Revenue Estimator
                </span>
                <h3 className="font-heading font-black text-xl text-white">
                  Step 1: Choose Your Kiosk Model
                </h3>
              </div>

              {/* Model Selector Buttons */}
              <div className="flex bg-white/10 p-1 rounded-2xl">
                {[
                  { id: 'spark', name: 'Spark (B&W)' },
                  { id: 'pro', name: 'Pro (Colour)', badge: 'POPULAR' },
                  { id: 'ultra', name: 'Ultra (Dual)' },
                ].map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setModel(m.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all relative ${
                      model === m.id
                        ? 'bg-gradient-to-r from-q-orange to-q-pink text-white shadow-md'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    <span>{m.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sliders Container */}
            <div className="space-y-6 mt-6">
              
              {/* Slider 1: Average Prints Per Day */}
              <div>
                <div className="flex justify-between items-center text-sm font-bold mb-2">
                  <span className="text-zinc-300">Average Prints per Day:</span>
                  <span className="text-q-cyan font-heading text-lg font-black">
                    {printsPerDay} sheets/day
                  </span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="1200"
                  step="25"
                  value={printsPerDay}
                  onChange={(e) => setPrintsPerDay(Number(e.target.value))}
                  className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-q-pink"
                />
                <div className="flex justify-between text-[10px] text-zinc-500 font-bold mt-1">
                  <span>50 (Quiet PG)</span>
                  <span>350 (Hostel/Dept)</span>
                  <span>1,200 (Central Library)</span>
                </div>
              </div>

              {/* Slider 2: B/W vs Colour Ratio (disabled for Spark) */}
              {model !== 'spark' && (
                <div>
                  <div className="flex justify-between items-center text-sm font-bold mb-2">
                    <span className="text-zinc-300">Colour vs B/W Ratio:</span>
                    <span className="text-q-pink font-heading text-lg font-black">
                      {100 - colorRatio}% B&W / {colorRatio}% Colour
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="60"
                    step="5"
                    value={colorRatio}
                    onChange={(e) => setColorRatio(Number(e.target.value))}
                    className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-q-purple"
                  />
                  <div className="flex justify-between text-[10px] text-zinc-500 font-bold mt-1">
                    <span>95% B&W (Typical campus)</span>
                    <span>25% Colour (Balanced)</span>
                    <span>60% Colour (Design school)</span>
                  </div>
                </div>
              )}

              {/* Sliders 3 & 4: Per Page Pricing Customization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <div className="flex justify-between text-xs font-bold text-zinc-300 mb-1">
                    <span>Your B/W Price:</span>
                    <span className="text-white font-black">₹{bwPrice.toFixed(2)}/pg</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="6"
                    step="0.5"
                    value={bwPrice}
                    onChange={(e) => setBwPrice(Number(e.target.value))}
                    className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-q-orange"
                  />
                  <span className="text-[10px] text-zinc-400 mt-1 block">Cost: ₹0.62 | Margin: ₹{(bwPrice - 0.62).toFixed(2)}</span>
                </div>

                {model !== 'spark' && (
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex justify-between text-xs font-bold text-zinc-300 mb-1">
                      <span>Your Colour Price:</span>
                      <span className="text-white font-black">₹{colorPrice.toFixed(2)}/pg</span>
                    </div>
                    <input
                      type="range"
                      min="8"
                      max="20"
                      step="1"
                      value={colorPrice}
                      onChange={(e) => setColorPrice(Number(e.target.value))}
                      className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-q-cyan"
                    />
                    <span className="text-[10px] text-zinc-400 mt-1 block">Cost: ₹0.95 | Margin: ₹{(colorPrice - 0.95).toFixed(2)}</span>
                  </div>
                )}
              </div>

            </div>

            {/* Calculations Breakdown */}
            <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div className="p-3 rounded-2xl bg-white/5">
                <p className="text-[11px] font-bold text-zinc-400 uppercase">Monthly Revenue</p>
                <p className="font-heading font-black text-lg text-white mt-1">₹{monthlyRevenue.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/5">
                <p className="text-[11px] font-bold text-zinc-400 uppercase">Consumables Cost</p>
                <p className="font-heading font-black text-lg text-red-400 mt-1">-₹{monthlyPaperTonerCost.toLocaleString()}</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/5">
                <p className="text-[11px] font-bold text-zinc-400 uppercase">Platform Fee</p>
                <p className="font-heading font-black text-lg text-emerald-400 mt-1">₹0 (Free)</p>
              </div>
              <div className="p-3 rounded-2xl bg-white/5">
                <p className="text-[11px] font-bold text-zinc-400 uppercase">Payback Time</p>
                <p className="font-heading font-black text-lg text-q-cyan mt-1">{paybackMonths} Mo</p>
              </div>
            </div>

          </div>

          {/* Right: Net Earnings Highlight Card & Cloud Dashboard Preview */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Big Net Profit Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-ink via-[#0e2147] to-[#1a1438] border-2 border-white/20 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-44 h-44 bg-q-pink/20 rounded-full blur-2xl pointer-events-none" />

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Estimated Net Profit</span>
              </span>

              <div className="mt-6">
                <div className="text-5xl sm:text-6xl font-black font-heading text-gradient">
                  ₹{monthlyNetProfit.toLocaleString()}
                  <span className="text-xl sm:text-2xl text-white font-bold"> /mo</span>
                </div>
                <p className="mt-2 text-sm text-zinc-300 font-semibold">
                  Net take-home profit: <strong className="text-white">₹{annualProfit.toLocaleString()}/year</strong>
                </p>
              </div>

              <div className="mt-6 space-y-2.5 pt-6 border-t border-white/10 text-xs text-zinc-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>100% of UPI payments settled daily to your bank</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Zero staff or cashier required — 100% autonomous</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Estimated full hardware breakeven in {paybackMonths} months</span>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/store" className="block w-full">
                  <GradientButton variant="primary" size="lg" icon={ArrowUpRight} className="w-full">
                    Pre-Book Machine at ₹1,79,999
                  </GradientButton>
                </Link>
              </div>
            </div>

            {/* Cloud Dashboard Telemetry Preview Mockup */}
            <div className="p-6 rounded-3xl bg-white/[0.04] border border-white/10 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Laptop className="w-4 h-4 text-q-cyan" />
                  <span className="font-heading font-black text-white text-sm">
                    Quantan Cloud Dashboard
                  </span>
                </div>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                  Live Telemetry
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-4 text-center">
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-[10px] text-zinc-400 uppercase">Today's Revenue</span>
                  <p className="font-black text-sm text-white mt-0.5">₹1,840.00</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-[10px] text-zinc-400 uppercase">Paper Tray</span>
                  <p className="font-black text-sm text-emerald-400 mt-0.5">840 sheets</p>
                </div>
                <div className="p-2.5 rounded-xl bg-white/5">
                  <span className="text-[10px] text-zinc-400 uppercase">Black Toner</span>
                  <p className="font-black text-sm text-q-cyan mt-0.5">78% Full</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
