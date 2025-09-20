import React, { useState } from 'react'
import { Image, Play, X } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from './ui/Card'

export default function Gallery() {
  const { t } = useLanguage()
  const [selectedMedia, setSelectedMedia] = useState(null)

  const galleryItems = [
    {
      id: 1,
      type: 'image',
      url: '/api/placeholder/400/300',
      caption: 'Championship celebration after victory',
      thumbnail: '/api/placeholder/400/300'
    },
    {
      id: 2,
      type: 'image',
      url: '/api/placeholder/400/300',
      caption: 'Team training session in new facility',
      thumbnail: '/api/placeholder/400/300'
    },
    {
      id: 3,
      type: 'video',
      url: '/api/placeholder/400/300',
      caption: 'Highlights from championship match',
      thumbnail: '/api/placeholder/400/300'
    },
    {
      id: 4,
      type: 'image',
      url: '/api/placeholder/400/300',
      caption: 'Youth program graduation ceremony',
      thumbnail: '/api/placeholder/400/300'
    },
    {
      id: 5,
      type: 'image',
      url: '/api/placeholder/400/300',
      caption: 'Annual awards banquet',
      thumbnail: '/api/placeholder/400/300'
    },
    {
      id: 6,
      type: 'video',
      url: '/api/placeholder/400/300',
      caption: 'Behind the scenes training footage',
      thumbnail: '/api/placeholder/400/300'
    }
  ]

  return (
    <section id="gallery" className="py-16 bg-bg">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
          {t('gallery.title')}
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <Card 
              key={item.id} 
              className="overflow-hidden cursor-pointer group hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1"
              onClick={() => setSelectedMedia(item)}
            >
              <div className="relative h-64 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                {item.type === 'image' ? (
                  <Image className="h-16 w-16 text-textSecondary group-hover:text-primary transition-colors duration-200" />
                ) : (
                  <div className="relative">
                    <div className="h-16 w-16 bg-primary/20 rounded-full flex items-center justify-center group-hover:bg-primary/30 transition-colors duration-200">
                      <Play className="h-8 w-8 text-primary fill-current" />
                    </div>
                  </div>
                )}
                
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-200" />
              </div>
              
              <div className="p-4">
                <p className="text-sm text-textSecondary line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Modal */}
        {selectedMedia && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 animate-fade-in">
            <div className="relative max-w-4xl w-full bg-surface rounded-lg overflow-hidden">
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-200"
              >
                <X className="h-6 w-6" />
              </button>
              
              <div className="h-96 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                {selectedMedia.type === 'image' ? (
                  <Image className="h-24 w-24 text-textSecondary" />
                ) : (
                  <Play className="h-24 w-24 text-primary" />
                )}
              </div>
              
              <div className="p-6">
                <p className="text-textPrimary">{selectedMedia.caption}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}