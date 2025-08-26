'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const SolutionSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const features = [
    {
      icon: '🎮',
      title: 'Mode Enfant Autonome',
      description: 'L\'enfant crée ses histoires en choisissant personnages, lieux et actions'
    },
    {
      icon: '🎤',
      title: 'Voix familières',
      description: 'La voix d\'Orso ou celle des proches qui lisent les histoires'
    },
    {
      icon: '🛡️',
      title: 'Filtres parentaux',
      description: 'Excluez les sujets sensibles (araignées, hauteur, vitesse...)'
    },
    {
      icon: '📚',
      title: 'Bibliothèque personnelle',
      description: 'L\'enfant accède à toutes ses histoires favorites'
    },
    {
      icon: '🔒',
      title: '100% sécurisé',
      description: 'Child Protection Orso + contrôle parental total'
    },
    {
      icon: '✨',
      title: 'Créativité illimitée',
      description: 'Des milliers de combinaisons pour des histoires uniques'
    }
  ]

  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              La solution <span className="gradient-text">Orso Story</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Une peluche connectée qui transforme chaque soir en moment magique
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="premium-card hover:scale-105 transition-transform"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default SolutionSection