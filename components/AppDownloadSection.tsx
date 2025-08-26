'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'
import Image from 'next/image'
import QRCode from './QRCode'

const AppDownloadSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [selectedPlatform, setSelectedPlatform] = useState<'ios' | 'android'>('ios')

  return (
    <section id="download" className="section-padding bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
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
              className="inline-block px-6 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full font-bold mb-4"
            >
              🎁 TESTEZ GRATUITEMENT MAINTENANT
            </motion.div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Essayez l'app <span className="gradient-text">avant de soutenir</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Téléchargez l'application dès maintenant et découvrez l'interface magique 
              que votre enfant adorera. Certaines fonctionnalités seront débloquées après le Kickstarter.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: QR Code and Download */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="text-center lg:text-left"
            >
              {/* QR Code */}
              <div className="premium-card inline-block p-8 mb-8">
                <div className="bg-white p-4 rounded-2xl shadow-inner">
                  <QRCode url="https://orso-story.fr/app" size={192} />
                </div>
                <p className="text-sm text-gray-600 mt-4 font-medium">
                  📱 Scannez pour télécharger l'app
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Version beta disponible
                </p>
              </div>

              {/* Platform Selection */}
              <div className="flex justify-center lg:justify-start gap-4 mb-6">
                <motion.button
                  onClick={() => setSelectedPlatform('ios')}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    selectedPlatform === 'ios'
                      ? 'bg-black text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="mr-2">🍎</span> iOS
                </motion.button>
                <motion.button
                  onClick={() => setSelectedPlatform('android')}
                  className={`px-6 py-3 rounded-xl font-bold transition-all ${
                    selectedPlatform === 'android'
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-200 text-gray-700'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="mr-2">🤖</span> Android
                </motion.button>
              </div>

              {/* Download Buttons */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                {selectedPlatform === 'ios' ? (
                  <div className="space-y-4">
                    <a
                      href="#"
                      className="inline-block"
                      onClick={(e) => {
                        e.preventDefault()
                        alert('Bientôt disponible sur l\'App Store !')
                      }}
                    >
                      <img
                        src="https://tools.applemediaservices.com/api/badges/download-on-the-app-store/black/fr-fr?size=250x83"
                        alt="Download on App Store"
                        className="h-14"
                      />
                    </a>
                    <p className="text-sm text-gray-600">
                      Version beta disponible via TestFlight
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <a
                      href="#"
                      className="inline-block"
                      onClick={(e) => {
                        e.preventDefault()
                        alert('Bientôt disponible sur Google Play !')
                      }}
                    >
                      <img
                        src="https://play.google.com/intl/en_us/badges/static/images/badges/fr_badge_web_generic.png"
                        alt="Get it on Google Play"
                        className="h-20"
                      />
                    </a>
                    <p className="text-sm text-gray-600">
                      APK disponible pour test
                    </p>
                  </div>
                )}
              </motion.div>

              {/* Features List */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
                className="mt-8 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Mode enfant complet</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Création d'histoires</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-green-500 text-xl">✓</span>
                  <span>Interface parentale</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 text-xl">⏰</span>
                  <span>Lecture audio (après Kickstarter)</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 text-xl">⏰</span>
                  <span>Voix personnalisées (après Kickstarter)</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: App Screenshots */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              {/* Phone Mockup */}
              <div className="relative mx-auto max-w-sm">
                {/* Phone Frame */}
                <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl">
                  <div className="bg-black rounded-[2.5rem] p-1">
                    {/* Notch */}
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-10"></div>
                    
                    {/* Screen Content */}
                    <div className="bg-white rounded-[2.3rem] overflow-hidden">
                      {/* Status Bar */}
                      <div className="bg-gray-100 h-6"></div>
                      
                      {/* App Content */}
                      <div className="aspect-[9/19.5] relative">
                        {/* Check if images exist, otherwise show placeholder */}
                        <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center">
                          <div className="text-center p-8">
                            <span className="text-8xl">🐻</span>
                            <h3 className="text-2xl font-bold mt-4 mb-2">Orso Story</h3>
                            <p className="text-gray-600">Mode Enfant</p>
                            
                            {/* Mock UI */}
                            <div className="mt-8 space-y-3">
                              <div className="bg-white rounded-xl p-4 shadow-md">
                                <span className="text-3xl">📚</span>
                                <p className="text-sm mt-1">Mes Histoires</p>
                              </div>
                              <div className="bg-white rounded-xl p-4 shadow-md">
                                <span className="text-3xl">✨</span>
                                <p className="text-sm mt-1">Créer une Histoire</p>
                              </div>
                              <div className="bg-white rounded-xl p-4 shadow-md">
                                <span className="text-3xl">👨‍👩‍👧</span>
                                <p className="text-sm mt-1">Famille</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating UI Elements */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-8 -right-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-4 shadow-xl"
                >
                  <span className="text-2xl">🎮</span>
                  <p className="text-sm font-bold">Mode Autonome</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 }}
                  className="absolute -bottom-8 -left-8 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-2xl p-4 shadow-xl"
                >
                  <span className="text-2xl">🛡️</span>
                  <p className="text-sm font-bold">100% Sécurisé</p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.9 }}
                  className="absolute top-1/2 -right-12 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-2xl p-4 shadow-xl"
                >
                  <span className="text-2xl">📚</span>
                  <p className="text-sm font-bold">Bibliothèque</p>
                </motion.div>
              </div>

              {/* Navigation Dots */}
              <div className="flex justify-center gap-2 mt-8">
                <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
                <div className="w-2 h-2 bg-gray-300 rounded-full"></div>
              </div>
            </motion.div>
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1 }}
            className="text-center mt-16"
          >
            <div className="premium-card inline-block">
              <h3 className="text-2xl font-bold mb-2">
                🎉 Convaincu par l'application ?
              </h3>
              <p className="text-gray-600 mb-6">
                Soutenez-nous sur Kickstarter pour débloquer toutes les fonctionnalités
              </p>
              <motion.a
                href="#pledges"
                className="inline-block px-8 py-4 bg-gradient-to-r from-primary-500 to-secondary-500 text-white rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Soutenir le projet maintenant
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default AppDownloadSection