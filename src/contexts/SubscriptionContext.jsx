import React, { createContext, useContext, useState } from 'react'

const SubscriptionContext = createContext()

export function useSubscription() {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider')
  }
  return context
}

export function SubscriptionProvider({ children }) {
  const [subscriptionTier, setSubscriptionTier] = useState('free')

  const hasAccess = (feature) => {
    const permissions = {
      free: ['clubInfo', 'news', 'gallery'],
      fan: ['clubInfo', 'news', 'gallery', 'liveScores', 'roster', 'notifications'],
      sponsor: ['clubInfo', 'news', 'gallery', 'liveScores', 'roster', 'notifications', 'sponsorShowcase', 'analytics']
    }
    return permissions[subscriptionTier]?.includes(feature) || false
  }

  return (
    <SubscriptionContext.Provider value={{ subscriptionTier, setSubscriptionTier, hasAccess }}>
      {children}
    </SubscriptionContext.Provider>
  )
}