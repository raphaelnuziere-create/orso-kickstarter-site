'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const TeamSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })

  const team = [
    {
      name: 'Marie Dupont',
      role: 'Directrice Pédagogique',
      bio: '15 ans dans l\'animation jeunesse',
      emoji: '👩‍🏫'
    },
    {
      name: 'Thomas Martin',
      role: 'Expert IA & Papa',
      bio: 'Ingénieur Google, 3 enfants',
      emoji: '👨‍💻'
    },
    {
      name: 'Sophie Bernard',
      role: 'Designer Produit',
      bio: 'Ex-Djeco, spécialiste jouets',
      emoji: '👩‍🎨'
    }
  ]

  return (
    <section id="team" className="section-padding">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Une équipe <span className="gradient-text">passionnée</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Des professionnels de l'enfance et de la tech réunis pour créer la magie
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="text-8xl mb-4">{member.emoji}</div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="text-primary-600 font-medium">{member.role}</p>
                <p className="text-gray-600 mt-2">{member.bio}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="text-center premium-card"
            >
              <span className="text-4xl">🏆</span>
              <h4 className="font-bold mt-2">Prix Innovation</h4>
              <p className="text-sm text-gray-600">EdTech Awards 2024</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="text-center premium-card"
            >
              <span className="text-4xl">🇫🇷</span>
              <h4 className="font-bold mt-2">100% Français</h4>
              <p className="text-sm text-gray-600">Conçu et fabriqué en France</p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="text-center premium-card"
            >
              <span className="text-4xl">🔒</span>
              <h4 className="font-bold mt-2">RGPD Compliant</h4>
              <p className="text-sm text-gray-600">Données 100% sécurisées</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TeamSection