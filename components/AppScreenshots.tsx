'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { useState } from 'react'

const AppScreenshots = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [activeScreen, setActiveScreen] = useState(0)

  const screens = [
    {
      id: 'home',
      title: 'Page d\'accueil',
      description: 'Interface simple et ludique',
      content: (
        <div className="h-full bg-gradient-to-br from-purple-100 to-pink-100 p-6">
          <div className="text-center">
            <div className="bg-white rounded-3xl p-6 mb-4 shadow-lg">
              <span className="text-6xl">🐻</span>
              <h3 className="text-xl font-bold mt-2">Bonjour Emma !</h3>
              <p className="text-sm text-gray-600">Que veux-tu faire aujourd\'hui ?</p>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-2xl p-4 shadow">
                <span className="text-3xl">✨</span>
                <p className="text-xs mt-1">Créer</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow">
                <span className="text-3xl">📚</span>
                <p className="text-xs mt-1">Mes histoires</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow">
                <span className="text-3xl">👨‍👩‍👧</span>
                <p className="text-xs mt-1">Famille</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow">
                <span className="text-3xl">⚙️</span>
                <p className="text-xs mt-1">Parents</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'child-create',
      title: 'Création Enfant',
      description: 'L\'enfant choisit ses éléments',
      content: (
        <div className="h-full bg-gradient-to-br from-yellow-100 to-orange-100 p-6">
          <div className="bg-white rounded-3xl p-4 mb-3">
            <h3 className="text-lg font-bold text-center mb-3">Crée ton histoire ! 🎨</h3>
            
            <div className="space-y-3">
              <div className="bg-blue-100 rounded-xl p-3">
                <p className="text-xs font-bold mb-2">1. Choisis ton héros</p>
                <div className="flex gap-2 justify-center">
                  <span className="text-2xl">🦄</span>
                  <span className="text-2xl opacity-50">🐉</span>
                  <span className="text-2xl opacity-50">👸</span>
                  <span className="text-2xl opacity-50">🦸</span>
                </div>
              </div>
              
              <div className="bg-green-100 rounded-xl p-3">
                <p className="text-xs font-bold mb-2">2. Où se passe l\'histoire ?</p>
                <div className="flex gap-2 justify-center">
                  <span className="text-2xl opacity-50">🏰</span>
                  <span className="text-2xl">🌲</span>
                  <span className="text-2xl opacity-50">🌊</span>
                  <span className="text-2xl opacity-50">⭐</span>
                </div>
              </div>
              
              <div className="bg-purple-100 rounded-xl p-3">
                <p className="text-xs font-bold mb-2">3. Que fait ton héros ?</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-white rounded p-2">Aide un ami</div>
                  <div className="bg-white rounded p-2 opacity-50">Trouve un trésor</div>
                  <div className="bg-white rounded p-2 opacity-50">Apprend la magie</div>
                  <div className="bg-white rounded p-2 opacity-50">Sauve le monde</div>
                </div>
              </div>
            </div>
            
            <button className="w-full mt-3 bg-gradient-to-r from-green-400 to-blue-400 text-white rounded-xl p-3 font-bold text-sm">
              ✨ Créer mon histoire !
            </button>
          </div>
        </div>
      )
    },
    {
      id: 'parent-settings',
      title: 'Paramètres Parents',
      description: 'Contrôle parental complet',
      content: (
        <div className="h-full bg-gray-50 p-6">
          <div className="bg-white rounded-2xl p-4">
            <h3 className="text-lg font-bold mb-4">⚙️ Paramètres Parentaux</h3>
            
            <div className="space-y-3">
              <div className="border rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold">🛡️ Filtres de contenu</span>
                  <span className="text-xs bg-green-500 text-white px-2 py-1 rounded">Actif</span>
                </div>
                <p className="text-xs text-gray-600 mb-2">Sujets à exclure :</p>
                <div className="flex flex-wrap gap-1">
                  <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded">Araignées</span>
                  <span className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded">Hauteur</span>
                  <span className="bg-gray-100 text-gray-400 text-xs px-2 py-1 rounded">+ Ajouter</span>
                </div>
              </div>
              
              <div className="border rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold">⏰ Temps d\'écran</span>
                  <span className="text-xs">30 min/jour</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 rounded-full h-2 w-1/3"></div>
                </div>
              </div>
              
              <div className="border rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold">👨‍👩‍👧 Profils enfants</span>
                  <button className="text-xs text-blue-500">Gérer</button>
                </div>
                <div className="flex gap-2">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-pink-200 rounded-full flex items-center justify-center">
                      <span>👧</span>
                    </div>
                    <p className="text-xs mt-1">Emma</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center">
                      <span>👦</span>
                    </div>
                    <p className="text-xs mt-1">Lucas</p>
                  </div>
                </div>
              </div>
              
              <div className="border rounded-xl p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold">📊 Statistiques</span>
                  <button className="text-xs text-blue-500">Voir tout</button>
                </div>
                <p className="text-xs text-gray-600 mt-1">12 histoires créées cette semaine</p>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'parent-create',
      title: 'Création Parent',
      description: 'Histoire personnalisée du jour',
      content: (
        <div className="h-full bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
          <div className="bg-white rounded-2xl p-4">
            <h3 className="text-lg font-bold mb-3">📖 Histoire du soir</h3>
            
            <div className="space-y-3">
              <div className="bg-blue-50 rounded-xl p-3">
                <label className="text-xs font-bold text-gray-700">Pour qui ?</label>
                <select className="w-full mt-1 p-2 text-sm rounded border">
                  <option>Emma (5 ans)</option>
                  <option>Lucas (7 ans)</option>
                </select>
              </div>
              
              <div className="bg-green-50 rounded-xl p-3">
                <label className="text-xs font-bold text-gray-700">Qu\'a fait Emma aujourd\'hui ?</label>
                <div className="mt-2 space-y-1">
                  <label className="flex items-center gap-2 text-xs">
                    <input type="checkbox" checked readOnly className="rounded" />
                    A partagé ses jouets
                  </label>
                  <label className="flex items-center gap-2 text-xs">
                    <input type="checkbox" className="rounded" />
                    A aidé à ranger
                  </label>
                  <label className="flex items-center gap-2 text-xs">
                    <input type="checkbox" checked readOnly className="rounded" />
                    A été courageuse chez le docteur
                  </label>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-xl p-3">
                <label className="text-xs font-bold text-gray-700">Valeur à transmettre</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button className="bg-purple-200 text-purple-700 text-xs p-2 rounded">Le courage</button>
                  <button className="bg-gray-100 text-gray-500 text-xs p-2 rounded">Le partage</button>
                  <button className="bg-gray-100 text-gray-500 text-xs p-2 rounded">La gentillesse</button>
                  <button className="bg-gray-100 text-gray-500 text-xs p-2 rounded">L\'entraide</button>
                </div>
              </div>
              
              <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl p-3 font-bold text-sm">
                ✨ Générer l\'histoire
              </button>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'share-popup',
      title: 'Partage Famille',
      description: 'Envoyer à Mamie Ginette',
      content: (
        <div className="h-full bg-gray-50 p-6 flex items-center justify-center">
          <div className="bg-white rounded-3xl p-6 shadow-2xl w-full max-w-sm">
            <div className="text-center mb-4">
              <span className="text-5xl">💌</span>
              <h3 className="text-lg font-bold mt-2">Partager l\'histoire</h3>
              <p className="text-xs text-gray-600 mt-1">
                Demandez à un proche de lire cette histoire !
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs font-bold mb-2">📖 Histoire : Le courage d\'Emma</p>
                <p className="text-xs text-gray-600">
                  Emma a été très courageuse chez le docteur aujourd\'hui...
                </p>
              </div>
              
              <div>
                <label className="text-xs font-bold text-gray-700">Envoyer à :</label>
                <input 
                  type="text" 
                  placeholder="Mamie Ginette"
                  className="w-full mt-1 p-2 text-sm border rounded-lg"
                  defaultValue="Mamie Ginette"
                />
              </div>
              
              <div>
                <label className="text-xs font-bold text-gray-700">Par :</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <button className="bg-blue-100 text-blue-600 text-xs p-2 rounded flex items-center justify-center gap-1">
                    📱 SMS
                  </button>
                  <button className="bg-green-100 text-green-600 text-xs p-2 rounded flex items-center justify-center gap-1">
                    💬 WhatsApp
                  </button>
                  <button className="bg-purple-100 text-purple-600 text-xs p-2 rounded flex items-center justify-center gap-1">
                    ✉️ Email
                  </button>
                  <button className="bg-gray-100 text-gray-600 text-xs p-2 rounded flex items-center justify-center gap-1">
                    🔗 Lien
                  </button>
                </div>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
                <p className="text-xs text-yellow-800">
                  ⏰ <strong>Fonctionnalité complète après Kickstarter !</strong><br/>
                  En test : Mamie recevra le texte de l\'histoire à lire.
                </p>
              </div>
              
              <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl p-3 font-bold text-sm">
                Envoyer à Mamie Ginette 💕
              </button>
            </div>
          </div>
        </div>
      )
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              L'app en <span className="gradient-text">action</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvrez l'interface intuitive conçue pour les enfants et les parents
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Phone Mockup */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 }}
                className="relative mx-auto max-w-md"
              >
                {/* Phone Frame */}
                <div className="relative bg-black rounded-[3rem] p-3 shadow-2xl">
                  <div className="bg-black rounded-[2.5rem] p-1">
                    {/* Notch */}
                    <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full z-10"></div>
                    
                    {/* Screen */}
                    <div className="bg-white rounded-[2.3rem] overflow-hidden">
                      {/* Status Bar */}
                      <div className="bg-gray-100 h-6 flex items-center justify-between px-4">
                        <span className="text-xs">9:41</span>
                        <div className="flex gap-1">
                          <span className="text-xs">📶</span>
                          <span className="text-xs">🔋</span>
                        </div>
                      </div>
                      
                      {/* App Content */}
                      <div className="h-[600px] relative">
                        {screens[activeScreen].content}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Screen Selector */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold mb-6">Explorez les fonctionnalités</h3>
              {screens.map((screen, index) => (
                <motion.button
                  key={screen.id}
                  onClick={() => setActiveScreen(index)}
                  className={`w-full text-left p-4 rounded-xl transition-all ${
                    activeScreen === index
                      ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white shadow-xl'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <h4 className="font-bold">{screen.title}</h4>
                  <p className={`text-sm mt-1 ${
                    activeScreen === index ? 'text-white/90' : 'text-gray-600'
                  }`}>
                    {screen.description}
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AppScreenshots