'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const ProblemSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const problems = [
    {
      emoji: '📱',
      title: 'Trop d\'écrans',
      description: 'Les enfants passent en moyenne 4h par jour devant les écrans',
      stat: '4h/jour'
    },
    {
      emoji: '😔',
      title: 'Histoires répétitives',
      description: 'Les mêmes livres, encore et encore, sans personnalisation',
      stat: '73%'
    },
    {
      emoji: '🌍',
      title: 'Famille éloignée',
      description: 'Grand-mère trop loin pour raconter l\'histoire du soir',
      stat: '2/3'
    }
  ]

  return (
    <section id="problem" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              L'histoire du soir <span className="text-red-500">réinventée</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Parce que nos enfants méritent mieux que des écrans et des histoires génériques
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {problems.map((problem, index) => (
              <motion.div
                key={problem.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="text-6xl mb-4">{problem.emoji}</div>
                <div className="text-4xl font-bold text-red-500 mb-2">{problem.stat}</div>
                <h3 className="text-xl font-bold mb-2">{problem.title}</h3>
                <p className="text-gray-600">{problem.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProblemSection