import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

export default function ContactSection() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    // In a real app, this would send the form data to a server
    alert('Message sent successfully!')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <section id="contact" className="py-16 bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-textPrimary">
          {t('contact.title')}
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-textPrimary">Email</h3>
                  <p className="text-textSecondary">info@nkopava.cz</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-textPrimary">Phone</h3>
                  <p className="text-textSecondary">+420 123 456 789</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-textPrimary">Address</h3>
                  <p className="text-textSecondary">
                    Sportovní hala<br />
                    Opava, Czech Republic
                  </p>
                </div>
              </div>
            </Card>
          </div>
          
          {/* Contact Form */}
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <Input
                label={t('contact.name')}
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              
              <Input
                label={t('contact.email')}
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              
              <Input
                label={t('contact.message')}
                name="message"
                variant="textarea"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                required
              />
              
              <Button 
                type="submit" 
                variant="primary" 
                size="lg" 
                className="w-full group"
              >
                <Send className="h-5 w-5 mr-2 group-hover:translate-x-1 transition-transform duration-200" />
                {t('contact.send')}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  )
}