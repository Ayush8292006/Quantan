import React, { useEffect } from 'react';
import HeroSection from '../sections/HeroSection';
import TrustBarSection from '../sections/TrustBarSection';
import ProblemVsQuantanSection from '../sections/ProblemVsQuantanSection';
import HowItWorksSection from '../sections/HowItWorksSection';
import WhyQuantanSection from '../sections/WhyQuantanSection';
import NumbersSection from '../sections/NumbersSection';
import TestimonialsSection from '../sections/TestimonialsSection';
import LocationsSection from '../sections/LocationsSection';
import EarnWithQuantanSection from '../sections/EarnWithQuantanSection';
import FaqSection from '../sections/FaqSection';
import FinalCtaSection from '../sections/FinalCtaSection';

export default function HomePage() {
  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen">
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Trust Bar */}
      <TrustBarSection />

      {/* 3. The Problem vs Quantan */}
      <ProblemVsQuantanSection />

      {/* 4. How It Works */}
      <HowItWorksSection />

      {/* 5. Why Quantan (Feature Bento Grid) */}
      <WhyQuantanSection />

      {/* 6. Numbers that Build Trust (Power Navy Section) */}
      <NumbersSection />

      {/* 7. Testimonials Wall of Trust */}
      <TestimonialsSection />

      {/* 8. Where You'll Find Us + Map */}
      <LocationsSection />

      {/* 9. Earn with Quantan (ROI Calculator) */}
      <EarnWithQuantanSection />

      {/* 10. FAQ */}
      <FaqSection />

      {/* 11. Final CTA */}
      <FinalCtaSection />
    </main>
  );
}
