import React from 'react'
import { Check, Star, Crown, Users } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import Card from './ui/Card'
import Button from './ui/Button'

export default function PricingSection() {
  const { t } = useLanguage()
  const { subscriptionTier, setSubscriptionTier } = useSubscription()

  const plans = [
    {
      id: 'free',
      name: t('pricing.free'),
      price: 0,
      icon: Users,
      features: [
        'Club Info',
        'News Feed', 
        'Gallery View',
        'Basic Contact'
      ],
      color: 'text-textSecondary',
      popular: false
    },
    {
      id: 'fan',
      name: t('pricing.fan'),
      price: 5,
      icon: Star,
      features: [
        'All Free Features',
        'Live Scores',
        'Roster Access',
        'Event Notifications',
        'Priority Support'
      ],
      color: 'text-primary',
      popular: true
    },
    {
      id: 'sponsor',
      name: t('pricing.sponsor'),
      price: 50,
      icon: Crown,
      features: [
        'All Fan Features',
        'Sponsor Showcase',
        'Lead Capture',
        'Basic Analytics',
        'Direct Contact Channel',
        'Custom Branding'
      ],
      color: 'text-accent',
      popular: false
    }
  ]

  const handleSubscribe = (planId) => {
    setSubscriptionTier(planId)
    // In a real app, this would trigger payment processing
    console.log(`Subscribing to ${planId} plan`)
  }

  return (
    <section className="py-16 bg-bg">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-textPrimary">
            {t('pricing.title')}
          </h2>
          <p className="text-textSecondary max-w-2xl mx-auto">
            Choose the perfect plan for your engagement level with NK Opava.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon
            const isCurrent = subscriptionTier === plan.id
            
            return (
              <Card 
                key={plan.id} 
                className={`relative p-8 text-center transition-all duration-200 ${
                  plan.popular 
                    ? 'ring-2 ring-primary shadow-lg transform scale-105' 
                    : 'hover:shadow-lg hover:-translate-y-1'
                } ${isCurrent ? 'bg-primary/5 border-primary' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center`}>
                  <Icon className={`h-8 w-8 ${plan.color}`} />
                </div>
                
                <h3 className="text-xl font-bold mb-2 text-textPrimary">
                  {plan.name}
                </h3>
                
                <div className="mb-6">
                  <span className="text-4xl font-bold text-textPrimary">
                    ${plan.price}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-textSecondary">
                      {t('pricing.month')}
                    </span>
                  )}
                </div>
                
                <ul className="space-y-3 mb-8 text-left">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                      <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                      <span className="text-textSecondary">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Button
                  variant={plan.popular ? 'primary' : 'outline'}
                  size="lg"
                  className="w-full"
                  onClick={() => handleSubscribe(plan.id)}
                  disabled={isCurrent}
                >
                  {isCurrent ? t('pricing.current') : t('pricing.getStarted')}
                </Button>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}