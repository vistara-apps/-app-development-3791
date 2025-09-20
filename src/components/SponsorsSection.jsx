import React from 'react'
import { ExternalLink, Mail } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import Card from './ui/Card'
import Button from './ui/Button'

export default function SponsorsSection() {
  const { t } = useLanguage()
  const { hasAccess } = useSubscription()

  const sponsors = [
    {
      id: 1,
      name: 'TechSport Solutions',
      logoUrl: '/api/placeholder/200/100',
      websiteUrl: 'https://techsport.example.com',
      tier: 'premium'
    },
    {
      id: 2,
      name: 'Opava Athletic Gear',
      logoUrl: '/api/placeholder/200/100',
      websiteUrl: 'https://opavaathletic.example.com',
      tier: 'gold'
    },
    {
      id: 3,
      name: 'Local Fitness Center',
      logoUrl: '/api/placeholder/200/100',
      websiteUrl: 'https://localfitness.example.com',
      tier: 'silver'
    },
    {
      id: 4,
      name: 'Sports Medicine Clinic',
      logoUrl: '/api/placeholder/200/100',
      websiteUrl: 'https://sportsmed.example.com',
      tier: 'bronze'
    }
  ]

  const tierColors = {
    premium: 'from-yellow-400 to-yellow-600',
    gold: 'from-yellow-500 to-orange-500',
    silver: 'from-gray-300 to-gray-500',
    bronze: 'from-orange-400 to-orange-600'
  }

  return (
    <section id="sponsors" className="py-16 bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textPrimary">
            {t('sponsors.title')}
          </h2>
          {hasAccess('sponsorShowcase') && (
            <p className="text-textSecondary max-w-2xl mx-auto">
              We're grateful for the support of our sponsors who make our success possible.
            </p>
          )}
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {sponsors.map((sponsor) => (
            <Card 
              key={sponsor.id} 
              className="p-6 hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1 group cursor-pointer"
            >
              <div className={`h-24 bg-gradient-to-r ${tierColors[sponsor.tier]} rounded-lg mb-4 flex items-center justify-center`}>
                <span className="text-white font-bold text-sm text-center px-2">
                  {sponsor.name}
                </span>
              </div>
              
              <div className="text-center">
                <h3 className="font-medium text-sm mb-2 text-textPrimary group-hover:text-primary transition-colors duration-200">
                  {sponsor.name}
                </h3>
                {hasAccess('sponsorShowcase') && (
                  <ExternalLink className="h-4 w-4 text-textSecondary group-hover:text-primary mx-auto transition-colors duration-200" />
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* Become a Sponsor CTA */}
        <Card className="text-center py-12 bg-gradient-to-r from-primary/5 to-accent/5">
          <Mail className="h-16 w-16 text-primary mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-4 text-textPrimary">
            {t('sponsors.become')}
          </h3>
          <p className="text-textSecondary mb-6 max-w-md mx-auto">
            Partner with us to reach our passionate community and support local sports development.
          </p>
          <Button variant="primary" size="lg">
            {t('contact.title')}
          </Button>
        </Card>
      </div>
    </section>
  )
}