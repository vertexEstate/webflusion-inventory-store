import React from 'react';
import { Inventory } from '../components/Inventory';
import { MarketplaceBackdrop } from '../components/MarketplaceBackdrop';
import { MarketplaceCollections } from '../components/MarketplaceCollections';
import { HomeFilterProvider } from '../context/HomeFilterContext';
import { HowItWorks, LicenseGuide, SupportSection, HomeScrollHandler } from '../components/HomeSections';

export function Home() {
  return (
    <HomeFilterProvider>
      <HomeScrollHandler />
      <MarketplaceBackdrop />
      <Inventory />
      <HowItWorks />
      <div className="mx-auto max-w-wf px-6">
        <div className="wf-divider" />
      </div>
      <MarketplaceCollections />
      <LicenseGuide />
      <SupportSection />
    </HomeFilterProvider>
  );
}
