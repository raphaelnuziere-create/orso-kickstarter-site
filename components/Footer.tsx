'use client'

import { motion } from 'framer-motion'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container-custom">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🐻</span>
              <span className="text-xl font-display font-bold">Orso Story</span>
            </div>
            <p className="text-gray-400">
              L'ami qui raconte vos histoires
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Liens rapides</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#problem" className="hover:text-white transition-colors">Concept</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">Démo</a></li>
              <li><a href="#pledges" className="hover:text-white transition-colors">Offres</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Légal</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">CGU</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookies</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Suivez-nous</h4>
            <div className="flex gap-4 text-2xl">
              <a href="#" className="hover:text-primary-400 transition-colors">📘</a>
              <a href="#" className="hover:text-primary-400 transition-colors">📷</a>
              <a href="#" className="hover:text-primary-400 transition-colors">🐦</a>
              <a href="#" className="hover:text-primary-400 transition-colors">📧</a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2024 Orso Story - Tous droits réservés | Made with ❤️ in France</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer