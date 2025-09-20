import React, { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import LiveScores from './components/LiveScores'
import TeamRoster from './components/TeamRoster'
import NewsSection from './components/NewsSection'
import Gallery from './components/Gallery'
import SponsorsSection from './components/SponsorsSection'
import PricingSection from './components/PricingSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import { LanguageProvider } from './contexts/LanguageContext'
import { SubscriptionProvider } from './contexts/SubscriptionContext'

function App() {
  return (
    <LanguageProvider>
      <SubscriptionProvider>
        <div className="min-h-screen bg-bg">
          <Navbar />
          <HeroSection />
          <LiveScores />
          <TeamRoster />
          <NewsSection />
          <Gallery />
          <SponsorsSection />
          <PricingSection />
          <ContactSection />
          <Footer />
        </div>
      </SubscriptionProvider>
    </LanguageProvider>
  )
}

export default App