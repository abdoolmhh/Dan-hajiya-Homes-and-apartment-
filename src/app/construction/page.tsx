
'use client';

import React from 'react';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingFooter from '@/components/landing/LandingFooter';
import ConstructionHeroSection from '@/components/landing/sections/construction/ConstructionHeroSection';
import ConstructionServicesOverview from '@/components/landing/sections/construction/ConstructionServicesOverview';
import ConstructionPortfolioPreview from '@/components/landing/sections/construction/ConstructionPortfolioPreview';
import WhyChooseDanhajiyaConstructionSection from '@/components/landing/sections/construction/WhyChooseDanMamaConstructionSection'; // Keeping filename for simplicity, update content
import QuoteRequestFormSection from '@/components/landing/sections/construction/QuoteRequestFormSection';
import ConstructionCtaStrip from '@/components/landing/sections/construction/ConstructionCtaStrip';
import EstateDevelopmentSection from '@/components/landing/sections/construction/EstateDevelopmentSection';
import SmartBuildingSection from '@/components/landing/sections/construction/SmartBuildingSection';

export default function ConstructionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        <ConstructionHeroSection />
        <ConstructionServicesOverview />
        <EstateDevelopmentSection />
        <ConstructionPortfolioPreview />
        <SmartBuildingSection />
        <WhyChooseDanhajiyaConstructionSection />
        <QuoteRequestFormSection />
        <ConstructionCtaStrip />
      </main>
      <LandingFooter />
    </div>
  );
}
