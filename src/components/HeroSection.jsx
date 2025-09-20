import React from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import Button from './ui/Button'

export default function HeroSection() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative bg-gradient-to-br from-primary to-accent text-white overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative max-w-6xl mx-auto px-4 md:px-6 py-24 md:py-32">
        <div className="max-w-4xl mx-auto text-center animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-4 opacity-90">
            {t('hero.subtitle')}
          </p>
          <p className="text-lg mb-8 opacity-80 max-w-2xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>
          <Button variant="surface" size="lg" className="text-primary">
            {t('hero.cta')}
          </Button>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute bottom-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-lg"></div>
    </section>
  )
}