'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Countdown from 'react-countdown'
import Confetti from 'react-confetti'

const HeroSection = () => {
  const [mounted, setMounted] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  
  // Date de lancement Kickstarter
  const launchDate = new Date('2025-02-01T10:00:00')
  
  useEffect(() => {
    setMounted(true)
    // Confetti au chargement pour créer l'excitation
    setTimeout(() => setShowConfetti(true), 1000)
    setTimeout(() => setShowConfetti(false), 5000)
  }, [])

  const scrollToDemo = () => {
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
  }

  const countdownRenderer = ({ days, hours, minutes, seconds, completed }: any) => {
    if (completed) {
      return <span className="text-4xl font-bold text-green-500">🚀 C&apos;est parti !</span>
    } else {
      return (
        <div className="flex gap-4 justify-center">
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold gradient-text">{days}</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Jours</div>
          </div>
          <div className="text-5xl md:text-6xl font-bold text-gray-300">:</div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold gradient-text">{hours}</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Heures</div>
          </div>
          <div className="text-5xl md:text-6xl font-bold text-gray-300">:</div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold gradient-text">{minutes}</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Minutes</div>
          </div>
          <div className="text-5xl md:text-6xl font-bold text-gray-300">:</div>
          <div className="text-center">
            <div className="text-5xl md:text-6xl font-bold gradient-text">{seconds}</div>
            <div className="text-sm text-gray-600 uppercase tracking-wider">Secondes</div>
          </div>
        </div>
      )
    }
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
      
      <div className="container-custom relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Badge France */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full shadow-xl mb-8"
          >
            <span className="text-2xl">🇫🇷</span>
            <span className="font-bold text-gray-800">Création 100% Française</span>
            <span className="text-2xl">🧸</span>
          </motion.div>

          {/* Titre principal avec animation */}
          <motion.h1 
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <span className="block text-gray-900">La peluche qui</span>
            <span className="block gradient-text text-6xl md:text-8xl lg:text-9xl animate-pulse-slow">
              raconte vos histoires
            </span>
          </motion.h1>

          {/* Sous-titre */}
          <motion.p 
            className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            L'enfant crée ses propres histoires en toute autonomie, 
            racontées par la voix d'Orso ou de ceux qu'il aime
          </motion.p>

          {/* Points clés */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <span className="px-4 py-2 bg-white/80 rounded-full text-sm font-medium">
              🎮 Mode Enfant Autonome
            </span>
            <span className="px-4 py-2 bg-white/80 rounded-full text-sm font-medium">
              🛡️ Filtres Parentaux Personnalisables
            </span>
            <span className="px-4 py-2 bg-white/80 rounded-full text-sm font-medium">
              📚 Bibliothèque Illimitée
            </span>
          </motion.div>

          {/* Countdown Kickstarter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass-effect rounded-3xl p-8 mb-12 max-w-2xl mx-auto"
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-800">
              🚀 Lancement Kickstarter dans :
            </h3>
            {mounted && (
              <Countdown 
                date={launchDate} 
                renderer={countdownRenderer}
              />
            )}
          </motion.div>

          {/* Stats de traction */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="flex flex-wrap justify-center gap-8 mb-12"
          >
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">1,247</div>
              <div className="text-gray-600">Familles en attente</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-secondary-600">92%</div>
              <div className="text-gray-600">Adorent le concept</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-pink-600">4.9⭐</div>
              <div className="text-gray-600">Note des testeurs</div>
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button 
              onClick={() => document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' })}
              className="button-primary text-lg px-10 py-5 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span>📱</span>
                <span>Tester l'App Gratuitement</span>
                <span className="group-hover:translate-x-2 transition-transform">→</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            
            <button 
              onClick={() => window.open('https://kickstarter.com', '_blank')}
              className="button-secondary text-lg px-10 py-5 group"
            >
              <span className="flex items-center gap-2">
                <span>🚀</span>
                <span>Soutenir sur Kickstarter</span>
              </span>
            </button>
          </motion.div>

          {/* App Available Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="mt-8 text-center"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium">
              <span className="animate-pulse">🟢</span>
              App disponible en test - Fonctionnalités complètes après Kickstarter
            </span>
          </motion.div>

          {/* Image/Video placeholder avec animation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-20 relative"
          >
            <div className="relative mx-auto max-w-4xl">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 via-secondary-400 to-pink-400 rounded-3xl blur-3xl opacity-30 animate-pulse-slow" />
              
              {/* Video/Image container */}
              <div className="relative glass-effect rounded-3xl p-2 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-6xl mb-4">🐻</div>
                    <p className="text-2xl font-bold text-gray-700 mb-2">
                      Vidéo de présentation
                    </p>
                    <p className="text-gray-600">
                      Découvrez Orso en action avec une famille
                    </p>
                    <button className="mt-4 px-6 py-3 bg-white rounded-full shadow-lg hover:shadow-xl transition-shadow">
                      ▶️ Regarder (2 min)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Éléments décoratifs animés */}
      <div className="absolute top-20 left-10 text-4xl animate-float-slow opacity-30">⭐</div>
      <div className="absolute top-40 right-20 text-5xl animate-float-slow animation-delay-2000 opacity-30">🌟</div>
      <div className="absolute bottom-20 left-20 text-6xl animate-wiggle-slow opacity-20">🧸</div>
      <div className="absolute bottom-40 right-10 text-4xl animate-float-slow animation-delay-4000 opacity-30">✨</div>
    </section>
  )
}

export default HeroSection