import React, { createContext, useContext, useState } from 'react'

const LanguageContext = createContext()

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

const translations = {
  en: {
    nav: {
      home: 'Home',
      team: 'Team',
      news: 'News',
      gallery: 'Gallery',
      sponsors: 'Sponsors',
      contact: 'Contact'
    },
    hero: {
      title: 'Nohejbalový Klub Opava',
      subtitle: 'Your All-Access Pass to Nohejbalový Klub Opava',
      description: 'Experience the excitement of volleyball with live updates, team news, and exclusive content.',
      cta: 'Join Now'
    },
    scores: {
      title: 'Live Scores',
      upcoming: 'Upcoming Matches',
      recent: 'Recent Results'
    },
    roster: {
      title: 'Team Roster',
      position: 'Position',
      number: 'Number'
    },
    news: {
      title: 'Latest News',
      readMore: 'Read More'
    },
    gallery: {
      title: 'Gallery'
    },
    sponsors: {
      title: 'Our Sponsors',
      become: 'Become a Sponsor'
    },
    pricing: {
      title: 'Choose Your Plan',
      free: 'Free',
      fan: 'Fan',
      sponsor: 'Sponsor',
      month: '/month',
      getStarted: 'Get Started',
      current: 'Current Plan'
    },
    contact: {
      title: 'Get in Touch',
      name: 'Name',
      email: 'Email',
      message: 'Message',
      send: 'Send Message'
    }
  },
  cz: {
    nav: {
      home: 'Domů',
      team: 'Tým',
      news: 'Zprávy',
      gallery: 'Galerie',
      sponsors: 'Sponzoři',
      contact: 'Kontakt'
    },
    hero: {
      title: 'Nohejbalový Klub Opava',
      subtitle: 'Váš přístup k Nohejbalovému Klubu Opava',
      description: 'Zažijte vzrušení volejbalu s živými aktualizacemi, týmovými zprávami a exkluzivním obsahem.',
      cta: 'Připojit se'
    },
    scores: {
      title: 'Živé Skóre',
      upcoming: 'Nadcházející Zápasy',
      recent: 'Nedávné Výsledky'
    },
    roster: {
      title: 'Sestava Týmu',
      position: 'Pozice',
      number: 'Číslo'
    },
    news: {
      title: 'Nejnovější Zprávy',
      readMore: 'Číst Více'
    },
    gallery: {
      title: 'Galerie'
    },
    sponsors: {
      title: 'Naši Sponzoři',
      become: 'Staňte se Sponzorem'
    },
    pricing: {
      title: 'Vyberte si Váš Plán',
      free: 'Zdarma',
      fan: 'Fanoušek',
      sponsor: 'Sponzor',
      month: '/měsíc',
      getStarted: 'Začít',
      current: 'Současný Plán'
    },
    contact: {
      title: 'Kontaktujte Nás',
      name: 'Jméno',
      email: 'E-mail',
      message: 'Zpráva',
      send: 'Odeslat Zprávu'
    }
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  const t = (key) => {
    const keys = key.split('.')
    let value = translations[language]
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}