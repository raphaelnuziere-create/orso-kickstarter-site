'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const DemoSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    childName: '',
    activity: '',
    value: '',
  })
  const [generatedStory, setGeneratedStory] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)

  const activities = [
    'a partagé ses jouets',
    'a aidé à ranger',
    'a fait un câlin',
    'a dit merci',
    'a été courageux',
  ]

  const values = [
    'Le partage',
    'La gentillesse',
    'Le courage',
    'La gratitude',
    'L\'entraide',
  ]

  const generateStory = () => {
    setIsGenerating(true)
    
    // Simulation de génération
    setTimeout(() => {
      const story = `Il était une fois ${formData.childName || 'Emma'}, 
      un enfant extraordinaire qui adorait les aventures. 
      Aujourd'hui était spécial car ${formData.childName || 'Emma'} ${formData.activity || 'a partagé ses jouets'}.
      
      Orso, le petit ours magique, était très fier et lui dit : 
      "Tu sais, ${formData.value || 'le partage'} est l'une des plus belles qualités au monde ! 
      Grâce à toi, tous tes amis sont heureux."
      
      Et c'est ainsi que ${formData.childName || 'Emma'} découvrit que chaque bonne action 
      rendait le monde un peu plus magique...`
      
      setGeneratedStory(story)
      setStep(3)
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <section id="demo" className="section-padding relative overflow-hidden">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <motion.h2 
              className="text-4xl md:text-6xl font-display font-bold mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
            >
              <span className="gradient-text">Créez une histoire magique</span>
            </motion.h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez comment Orso transforme les moments de vie de votre enfant 
              en aventures personnalisées
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {/* Progress bar */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1">
                  <div className="relative">
                    <div className={`h-2 rounded-full transition-all ${
                      step >= s ? 'bg-gradient-to-r from-primary-500 to-secondary-500' : 'bg-gray-200'
                    }`} />
                    <div className={`absolute -top-8 left-0 right-0 text-center text-sm font-medium ${
                      step >= s ? 'text-primary-600' : 'text-gray-400'
                    }`}>
                      {s === 1 && '1. Personnaliser'}
                      {s === 2 && '2. Générer'}
                      {s === 3 && '3. Partager'}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Step 1: Form */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                className="premium-card"
              >
                <h3 className="text-2xl font-bold mb-6 text-center">
                  Racontez-nous votre journée 🌟
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Prénom de votre enfant
                    </label>
                    <input
                      type="text"
                      placeholder="Emma"
                      value={formData.childName}
                      onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Qu'a fait votre enfant aujourd'hui ?
                    </label>
                    <select
                      value={formData.activity}
                      onChange={(e) => setFormData({ ...formData, activity: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none transition-colors"
                    >
                      <option value="">Choisir une activité...</option>
                      {activities.map((activity) => (
                        <option key={activity} value={activity}>{activity}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quelle valeur souhaitez-vous transmettre ?
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {values.map((value) => (
                        <button
                          key={value}
                          onClick={() => setFormData({ ...formData, value })}
                          className={`px-4 py-3 rounded-xl border-2 transition-all ${
                            formData.value === value
                              ? 'border-primary-500 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-primary-300'
                          }`}
                        >
                          {value}
                        </button>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    onClick={() => setStep(2)}
                    className="w-full button-primary text-lg"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Créer l'histoire ✨
                  </motion.button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Generating */}
            {step === 2 && !generatedStory && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="premium-card text-center py-16"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 mb-6">
                  <div className="w-full h-full border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Orso crée votre histoire...</h3>
                <p className="text-gray-600">Un instant de magie en cours ✨</p>
                <button
                  onClick={generateStory}
                  className="mt-6 text-primary-600 underline"
                >
                  Simuler la génération
                </button>
              </motion.div>
            )}

            {/* Step 3: Story Result */}
            {step === 3 && generatedStory && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-6"
              >
                <div className="premium-card">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl">📖</span>
                    <h3 className="text-2xl font-bold">Votre histoire est prête !</h3>
                  </div>
                  
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 mb-6">
                    <p className="text-lg leading-relaxed text-gray-700 whitespace-pre-line">
                      {generatedStory}
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <motion.button
                      className="flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>🎤</span>
                      <span>Envoyer à Mamie pour qu'elle raconte</span>
                    </motion.button>
                    
                    <motion.button
                      className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>🎧</span>
                      <span>Écouter un extrait</span>
                    </motion.button>
                  </div>
                </div>

                <div className="premium-card bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                  <h3 className="text-2xl font-bold mb-2">
                    Imaginez 365 histoires comme celle-ci ! 🌟
                  </h3>
                  <p className="mb-6 opacity-90">
                    Avec Orso, créez une histoire unique chaque soir, 
                    adaptée aux aventures du jour de votre enfant.
                  </p>
                  <motion.a
                    href="https://kickstarter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block px-8 py-4 bg-white text-primary-600 rounded-full font-bold hover:shadow-xl transition-shadow"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Obtenir Orso avec -40% sur Kickstarter
                  </motion.a>
                </div>

                <button
                  onClick={() => {
                    setStep(1)
                    setGeneratedStory('')
                    setFormData({ childName: '', activity: '', value: '' })
                  }}
                  className="text-gray-600 underline"
                >
                  Créer une autre histoire
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 text-6xl opacity-10 animate-float-slow">📚</div>
      <div className="absolute bottom-10 left-10 text-8xl opacity-10 animate-wiggle-slow">🐻</div>
    </section>
  )
}

export default DemoSection