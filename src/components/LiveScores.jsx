import React from 'react'
import { Clock, Trophy } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useSubscription } from '../contexts/SubscriptionContext'
import Card from './ui/Card'

export default function LiveScores() {
  const { t } = useLanguage()
  const { hasAccess } = useSubscription()

  const upcomingMatches = [
    {
      id: 1,
      date: '2024-01-15',
      time: '18:00',
      opponent: 'SK Ostrava',
      venue: 'Home'
    },
    {
      id: 2,
      date: '2024-01-22',
      time: '16:30',
      opponent: 'TJ Brno',
      venue: 'Away'
    }
  ]

  const recentResults = [
    {
      id: 1,
      date: '2024-01-08',
      opponent: 'HC Frýdek-Místek',
      homeScore: 3,
      awayScore: 1,
      result: 'W'
    },
    {
      id: 2,
      date: '2024-01-01',
      opponent: 'VK Přerov',
      homeScore: 2,
      awayScore: 3,
      result: 'L'
    }
  ]

  if (!hasAccess('liveScores')) {
    return (
      <section className="py-16 bg-surface">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
            {t('scores.title')}
          </h2>
          <Card className="text-center py-12">
            <Trophy className="h-16 w-16 text-textSecondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Premium Feature</h3>
            <p className="text-textSecondary">Upgrade to Fan tier to access live scores and match updates.</p>
          </Card>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
          {t('scores.title')}
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Upcoming Matches */}
          <Card>
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Clock className="h-5 w-5 mr-2 text-primary" />
              {t('scores.upcoming')}
            </h3>
            <div className="space-y-4">
              {upcomingMatches.map((match) => (
                <div key={match.id} className="flex justify-between items-center p-4 bg-bg rounded-lg">
                  <div>
                    <p className="font-medium">NK Opava vs {match.opponent}</p>
                    <p className="text-sm text-textSecondary">{match.venue}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{match.date}</p>
                    <p className="text-sm text-textSecondary">{match.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Results */}
          <Card>
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <Trophy className="h-5 w-5 mr-2 text-accent" />
              {t('scores.recent')}
            </h3>
            <div className="space-y-4">
              {recentResults.map((match) => (
                <div key={match.id} className="flex justify-between items-center p-4 bg-bg rounded-lg">
                  <div>
                    <p className="font-medium">NK Opava vs {match.opponent}</p>
                    <p className="text-sm text-textSecondary">{match.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-lg">
                      {match.homeScore} - {match.awayScore}
                    </p>
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                      match.result === 'W' ? 'bg-accent text-white' : 'bg-red-500 text-white'
                    }`}>
                      {match.result}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}