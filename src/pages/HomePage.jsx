import React, { useEffect } from 'react';
import HeroSection from '../sections/HeroSection';
import TrustBarSection from '../sections/TrustBarSection';
import ProblemVsQuantanSection from '../sections/ProblemVsQuantanSection';
import HowItWorksSection from '../sections/HowItWorksSection';
import Kiosk3DExplodedSection from '../sections/Kiosk3DExplodedSection';
import WhyQuantanSection from '../sections/WhyQuantanSection';
import CompetitorCompareSection from '../sections/CompetitorCompareSection';
import NumbersSection from '../sections/NumbersSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import LocationsSection from '../sections/LocationsSection';
import EarnWithQuantanSection from '../sections/EarnWithQuantanSection';
import FaqSection from '../sections/FaqSection';
import FinalCtaSection from '../sections/FinalCtaSection';

export default function HomePage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen">
      {/* 1. Hero with Real WebGL 3D Interactive Kiosk */}
      <HeroSection />

      {/* 2. Trust Bar */}
      <TrustBarSection />

      {/* 3. The Problem vs Quantan */}
      <ProblemVsQuantanSection />

      {/* 4. How It Works (Scroll-Driven Interactive Journey) */}
      <HowItWorksSection />

      {/* 5. 3D Architectural Hardware Breakdown (Physical Layer Exploded View) */}
      <Kiosk3DExplodedSection />

      {/* 6. Why Quantan (Grounded Bento Grid) */}
      <WhyQuantanSection />

      {/* 7. Competitor Comparison Battlecard (vs QwikPrint & PrintBuddy) */}
      <CompetitorCompareSection />

      {/* 8. Numbers that Build Trust (Power Navy Section) */}
      <NumbersSection />

      {/* 9. Testimonials Wall of Trust */}
      <TestimonialsSection />

      {/* 10. Where You'll Find Us + Interactive Map */}
      <LocationsSection />

      {/* 11. Earn with Quantan (ROI Calculator) */}
      <EarnWithQuantanSection />

      {/* 12. FAQ */}
      <FaqSection />

      {/* 13. Final CTA */}
      <FinalCtaSection />
    </main>
  );
}
