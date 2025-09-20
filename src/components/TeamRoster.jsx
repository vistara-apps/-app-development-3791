import React from 'react'
import { User, Lock } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import Card from './ui/Card'

export default function TeamRoster() {
  const { t } = useLanguage()
  const { hasAccess } = useSubscription()

  const players = [
    {
      id: 1,
      name: 'Tomáš Novák',
      position: 'Setter',
      number: 7,
      imageUrl: '/api/placeholder/150/150'
    },
    {
      id: 2,
      name: 'Jan Svoboda',
      position: 'Outside Hitter',
      number: 12,
      imageUrl: '/api/placeholder/150/150'
    },
    {
      id: 3,
      name: 'Petr Dvořák',
      position: 'Middle Blocker',
      number: 9,
      imageUrl: '/api/placeholder/150/150'
    },
    {
      id: 4,
      name: 'Martin Černý',
      position: 'Libero',
      number: 1,
      imageUrl: '/api/placeholder/150/150'
    },
    {
      id: 5,
      name: 'Pavel Procházka',
      position: 'Opposite',
      number: 15,
      imageUrl: '/api/placeholder/150/150'
    },
    {
      id: 6,
      name: 'Lukáš Veselý',
      position: 'Outside Hitter',
      number: 8,
      imageUrl: '/api/placeholder/150/150'
    }
  ]

  if (!hasAccess('roster')) {
    return (
      <section id="team" className="py-16 bg-bg">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
            {t('roster.title')}
          </h2>
          <Card className="text-center py-12">
            <Lock className="h-16 w-16 text-textSecondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Premium Feature</h3>
            <p className="text-textSecondary">Upgrade to Fan tier to access detailed team roster information.</p>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section id="team" className="py-16 bg-bg">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
          {t('roster.title')}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {players.map((player) => (
            <Card key={player.id} className="text-center hover:shadow-lg transition-shadow duration-200">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
                <User className="h-12 w-12 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{player.name}</h3>
              <p className="text-textSecondary mb-1">{player.position}</p>
              <div className="flex justify-center items-center space-x-4 text-sm">
                <span className="flex items-center">
                  <span className="font-medium mr-1">{t('roster.number')}:</span>
                  <span className="bg-primary text-white px-2 py-1 rounded-full text-xs font-bold">
                    {player.number}
                  </span>
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}