import React from 'react'
import { Calendar, ArrowRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from './ui/Card'
import Button from './ui/Button'

export default function NewsSection() {
  const { t } = useLanguage()

  const news = [
    {
      id: 1,
      title: 'Victory Against SK Ostrava',
      excerpt: 'Team delivers outstanding performance in championship match with stellar plays and teamwork.',
      publishDate: '2024-01-08',
      imageUrl: '/api/placeholder/400/200',
      category: 'Match Report'
    },
    {
      id: 2,
      title: 'New Training Facility Opens',
      excerpt: 'State-of-the-art training facility officially opens, providing world-class amenities for our athletes.',
      publishDate: '2024-01-05',
      imageUrl: '/api/placeholder/400/200',
      category: 'Club News'
    },
    {
      id: 3,
      title: 'Youth Program Expansion',
      excerpt: 'Expanding our youth development program to include more age groups and advanced training modules.',
      publishDate: '2024-01-02',
      imageUrl: '/api/placeholder/400/200',
      category: 'Development'
    }
  ]

  return (
    <section id="news" className="py-16 bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
          {t('news.title')}
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow duration-200">
              <div className="h-48 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <div className="text-6xl opacity-20">📰</div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-textSecondary mb-2">
                  <Calendar className="h-4 w-4 mr-1" />
                  {article.publishDate}
                  <span className="ml-auto bg-primary/10 text-primary px-2 py-1 rounded-full text-xs">
                    {article.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-semibold mb-2 text-textPrimary">
                  {article.title}
                </h3>
                
                <p className="text-textSecondary mb-4 line-clamp-3">
                  {article.excerpt}
                </p>
                
                <Button variant="ghost" size="sm" className="group">
                  {t('news.readMore')}
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}