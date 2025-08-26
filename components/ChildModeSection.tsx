'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const ChildModeSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeTab, setActiveTab] = useState('autonomy')

  const features = {
    autonomy: {
      icon: '🎮',
      title: 'Mode Enfant 100% Autonome',
      description: 'Votre enfant navigue seul en toute sécurité',
      details: [
        {
          icon: '🎨',
          title: 'Création simplifiée',
          text: 'Interface adaptée où l\'enfant choisit ses personnages, lieux et actions'
        },
        {
          icon: '📚',
          title: 'Sa bibliothèque personnelle',
          text: 'Accès à toutes ses histoires favorites en un clic'
        },
        {
          icon: '🎯',
          title: 'Navigation intuitive',
          text: 'Conçue avec des ergonomes spécialisés en interface enfant'
        },
        {
          icon: '🔊',
          title: 'Voix au choix',
          text: 'La voix d\'Orso ou celle des proches enregistrée'
        }
      ]
    },
    safety: {
      icon: '🛡️',
      title: 'Protection Parentale Avancée',
      description: 'Vous gardez le contrôle total du contenu',
      details: [
        {
          icon: '🚫',
          title: 'Filtres personnalisables',
          text: 'Excluez les sujets sensibles : araignées, hauteur, vitesse...'
        },
        {
          icon: '👨‍👩‍👧',
          title: 'Contrôle parental complet',
          text: 'Validez les thèmes et personnages disponibles'
        },
        {
          icon: '🔒',
          title: 'Child Protection Orso',
          text: 'IA surveillée qui garantit des contenus 100% adaptés'
        },
        {
          icon: '📊',
          title: 'Suivi d\'activité',
          text: 'Consultez les histoires créées et le temps d\'utilisation'
        }
      ]
    },
    creative: {
      icon: '✨',
      title: 'Créativité Sans Limites',
      description: 'L\'imagination de votre enfant prend vie',
      details: [
        {
          icon: '🦸',
          title: 'Personnages variés',
          text: 'Dragons, princesses, astronautes, animaux...'
        },
        {
          icon: '🏰',
          title: 'Univers multiples',
          text: 'Château, espace, forêt magique, océan...'
        },
        {
          icon: '🎭',
          title: 'Actions et aventures',
          text: 'Sauvetages, découvertes, amitiés, apprentissages...'
        },
        {
          icon: '🌈',
          title: 'Personnalisation totale',
          text: 'Chaque histoire est unique et mémorable'
        }
      ]
    }
  }

  return (
    <section className="section-padding bg-gradient-to-br from-yellow-50 via-pink-50 to-purple-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Header */}
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0 }}
              animate={inView ? { scale: 1 } : {}}
              className="inline-block px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold mb-4"
            >
              🌟 NOUVEAUTÉ EXCLUSIVE
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Mode <span className="gradient-text">Enfant Autonome</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Votre enfant devient le héros créateur de ses propres histoires, 
              en toute sécurité et avec votre contrôle parental
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {Object.entries(features).map(([key, feature]) => (
              <motion.button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-3 rounded-full font-bold transition-all ${
                  activeTab === key
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-xl scale-105'
                    : 'bg-white text-gray-700 hover:shadow-lg'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-2xl mr-2">{feature.icon}</span>
                <span>{feature.title}</span>
              </motion.button>
            ))}
          </div>

          {/* Content */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Features List */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-3xl font-bold mb-4">
                {features[activeTab as keyof typeof features].description}
              </h3>
              
              <div className="space-y-4">
                {features[activeTab as keyof typeof features].details.map((detail, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 items-start"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl flex items-center justify-center text-2xl shadow-md">
                      {detail.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900">{detail.title}</h4>
                      <p className="text-gray-600">{detail.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Special Badge */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 p-4 bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl"
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🏆</span>
                  <div>
                    <p className="font-bold text-gray-900">
                      Approuvé par les psychologues pour enfants
                    </p>
                    <p className="text-sm text-gray-600">
                      Favorise l'autonomie et la créativité dès 3 ans
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Visual Demo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              {/* Device mockup */}
              <div className="relative mx-auto max-w-md">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 rounded-3xl blur-2xl opacity-30 animate-pulse-slow" />
                
                <div className="relative bg-white rounded-3xl p-4 shadow-2xl">
                  {/* Screen */}
                  <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 aspect-[3/4]">
                    <div className="text-center">
                      <div className="text-6xl mb-4">👦</div>
                      <h4 className="text-xl font-bold mb-4">Interface Enfant</h4>
                      
                      {/* Mock UI elements */}
                      <div className="space-y-3">
                        <div className="bg-white rounded-xl p-3 shadow-md">
                          <span className="text-2xl">🦄</span> Choisir un personnage
                        </div>
                        <div className="bg-white rounded-xl p-3 shadow-md">
                          <span className="text-2xl">🏰</span> Choisir un lieu
                        </div>
                        <div className="bg-white rounded-xl p-3 shadow-md">
                          <span className="text-2xl">⚡</span> Choisir une action
                        </div>
                        <button className="w-full bg-gradient-to-r from-green-400 to-blue-400 text-white rounded-xl p-3 font-bold">
                          ✨ Créer mon histoire !
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-8 -right-8 bg-yellow-400 rounded-full p-3 shadow-xl animate-bounce-slow">
                  <span className="text-2xl">⭐</span>
                </div>
                <div className="absolute -bottom-8 -left-8 bg-pink-400 rounded-full p-3 shadow-xl animate-float-slow">
                  <span className="text-2xl">🎨</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <div className="premium-card">
              <div className="text-3xl font-bold gradient-text">100%</div>
              <div className="text-gray-600">Sécurisé</div>
            </div>
            <div className="premium-card">
              <div className="text-3xl font-bold gradient-text">3-12</div>
              <div className="text-gray-600">ans</div>
            </div>
            <div className="premium-card">
              <div className="text-3xl font-bold gradient-text">∞</div>
              <div className="text-gray-600">Histoires</div>
            </div>
            <div className="premium-card">
              <div className="text-3xl font-bold gradient-text">0</div>
              <div className="text-gray-600">Publicité</div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="text-center mt-12"
          >
            <p className="text-lg text-gray-600 mb-6">
              Offrez à votre enfant le pouvoir de créer ses propres aventures
            </p>
            <motion.a
              href="#pledges"
              className="inline-block px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Découvrir les offres Kickstarter
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ChildModeSection