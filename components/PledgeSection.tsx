'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const PledgeSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedPledge, setSelectedPledge] = useState('starter')

  const pledges = [
    {
      id: 'digital',
      name: 'Accès Digital',
      price: 39,
      originalPrice: 59,
      badge: null,
      color: 'from-blue-500 to-cyan-500',
      benefits: [
        '✅ Application iOS & Android',
        '✅ 365 histoires personnalisées',
        '✅ Voix de vos proches',
        '✅ Mode hors-ligne',
        '✅ Accès anticipé Beta'
      ],
      stock: 'Illimité',
      backers: 247
    },
    {
      id: 'starter',
      name: 'Pack Orso',
      price: 49,
      originalPrice: 89,
      badge: 'PLUS POPULAIRE',
      color: 'from-primary-500 to-secondary-500',
      benefits: [
        '🐻 Peluche Orso connectée',
        '✅ Tout du pack Digital',
        '✅ Connexion Bluetooth',
        '✅ Lavable en machine',
        '📦 Livraison France incluse',
        '🎁 Stickers Orso offerts'
      ],
      stock: '312 / 500',
      backers: 312
    },
    {
      id: 'premium',
      name: 'Pack Famille',
      price: 99,
      originalPrice: 179,
      badge: 'EARLY BIRD -45%',
      color: 'from-purple-500 to-pink-500',
      benefits: [
        '🐻 Peluche Orso Premium Edition',
        '♾️ Histoires ILLIMITÉES à vie',
        '🎨 Personnalisation avancée',
        '👨‍👩‍👧‍👦 5 profils enfants',
        '🎁 Coffret cadeau collector',
        '🚀 Accès VIP aux nouveautés',
        '📱 Support prioritaire 24/7',
        '🌍 Livraison mondiale gratuite'
      ],
      stock: '78 / 200',
      backers: 78
    }
  ]

  return (
    <section id="pledges" className="section-padding bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              className="inline-block px-6 py-2 bg-red-500 text-white rounded-full font-bold mb-4"
            >
              🔥 OFFRE LIMITÉE KICKSTARTER
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Choisissez votre <span className="gradient-text">aventure</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Rejoignez les {pledges.reduce((acc, p) => acc + p.backers, 0)} familles qui nous font déjà confiance
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {pledges.map((pledge, index) => (
              <motion.div
                key={pledge.id}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className={`relative ${pledge.id === 'starter' ? 'lg:-mt-4' : ''}`}
              >
                {pledge.badge && (
                  <div className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-gradient-to-r ${pledge.color} text-white rounded-full text-sm font-bold z-10 whitespace-nowrap`}>
                    {pledge.badge}
                  </div>
                )}
                
                <div className={`premium-card h-full ${
                  selectedPledge === pledge.id ? 'ring-4 ring-primary-500' : ''
                } ${pledge.id === 'starter' ? 'transform scale-105' : ''}`}>
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold mb-2">{pledge.name}</h3>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-5xl font-bold gradient-text">{pledge.price}€</span>
                      <span className="text-xl text-gray-400 line-through">{pledge.originalPrice}€</span>
                    </div>
                    <div className="mt-2 text-sm text-gray-600">
                      Économisez {pledge.originalPrice - pledge.price}€
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {pledge.benefits.map((benefit) => (
                      <li key={benefit} className="text-gray-700">
                        {benefit}
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Disponibilité</span>
                      <span className={`font-bold ${
                        pledge.stock === 'Illimité' ? 'text-green-600' : 'text-orange-600'
                      }`}>
                        {pledge.stock}
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Contributeurs</span>
                      <span className="font-bold">{pledge.backers}</span>
                    </div>

                    <motion.button
                      onClick={() => setSelectedPledge(pledge.id)}
                      className={`w-full py-4 rounded-xl font-bold text-white bg-gradient-to-r ${pledge.color} hover:shadow-xl transition-all`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {selectedPledge === pledge.id ? '✓ Sélectionné' : 'Choisir cette offre'}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <motion.a
              href="https://kickstarter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-12 py-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xl font-bold rounded-full shadow-2xl hover:shadow-3xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Continuer vers Kickstarter →
            </motion.a>
            <p className="mt-4 text-sm text-gray-600">
              Paiement sécurisé • Annulation possible • Livraison Mars 2025
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default PledgeSection