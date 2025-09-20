import React from 'react'
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-textPrimary text-white py-12">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Club Info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4">Nohejbalový Klub Opava</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Your All-Access Pass to Nohejbalový Klub Opava. Experience the excitement 
              of volleyball with live updates, team news, and exclusive content.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors duration-200">
                <Youtube className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#home" className="hover:text-white transition-colors duration-200">Home</a></li>
              <li><a href="#team" className="hover:text-white transition-colors duration-200">Team</a></li>
              <li><a href="#news" className="hover:text-white transition-colors duration-200">News</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors duration-200">Gallery</a></li>
              <li><a href="#sponsors" className="hover:text-white transition-colors duration-200">Sponsors</a></li>
            </ul>
          </div>
          
          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>info@nkopava.cz</li>
              <li>+420 123 456 789</li>
              <li>Sportovní hala<br />Opava, Czech Republic</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2024 Nohejbalový Klub Opava. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}