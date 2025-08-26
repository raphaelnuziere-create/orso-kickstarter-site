'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const FAQSection = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Mon enfant peut-il utiliser Orso en autonomie ?',
      answer: 'Oui ! Le Mode Enfant permet une navigation 100% autonome et sécurisée. L\'enfant peut créer ses histoires en choisissant personnages, lieux et actions. Il accède à sa bibliothèque personnelle et peut écouter avec la voix d\'Orso ou celle de ses proches.'
    },
    {
      question: 'Comment fonctionnent les filtres parentaux ?',
      answer: 'Vous personnalisez complètement le contenu ! Excluez les sujets sensibles pour votre enfant (araignées, hauteur, vitesse, pipi...). Le système Child Protection Orso garantit des contenus adaptés, et vous gardez le contrôle total sur les thèmes disponibles.'
    },
    {
      question: 'L\'application fonctionne-t-elle sans la peluche ?',
      answer: 'Oui ! L\'application fonctionne parfaitement avec n\'importe quelle enceinte Bluetooth, ou directement sur votre téléphone/tablette. La peluche Orso apporte simplement une dimension magique supplémentaire.'
    },
    {
      question: 'Comment les proches peuvent-ils raconter les histoires ?',
      answer: 'Super simple ! Vous envoyez un lien par SMS ou email. La personne lit l\'histoire sur son téléphone (5 min max), et sa voix est disponible dans l\'app. Parfait pour les grands-parents éloignés !'
    },
    {
      question: 'À partir de quel âge mon enfant peut-il utiliser Orso seul ?',
      answer: 'Le Mode Enfant est conçu pour les 3-12 ans. L\'interface s\'adapte à l\'âge : pictogrammes pour les plus petits, texte pour les plus grands. Les psychologues ont validé l\'ergonomie pour favoriser l\'autonomie dès 3 ans.'
    },
    {
      question: 'Combien d\'histoires mon enfant peut-il créer ?',
      answer: 'Pack Digital/Orso : 365 histoires/an. Pack Famille : ILLIMITÉ ! L\'enfant a accès à toute sa bibliothèque d\'histoires créées et peut les réécouter à l\'infini.'
    }
  ]

  return (
    <section id="faq" className="section-padding bg-gray-50">
      <div className="container-custom">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-4">
              Questions <span className="gradient-text">fréquentes</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tout ce que vous devez savoir avant de rejoindre l'aventure
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="mb-4"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full text-left p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold pr-4">{faq.question}</h3>
                    <motion.span
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      className="text-2xl text-primary-500 flex-shrink-0"
                    >
                      ⌄
                    </motion.span>
                  </div>
                  
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="mt-4 text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <p className="text-gray-600 mb-4">Encore des questions ?</p>
            <a
              href="mailto:hello@orso-story.com"
              className="inline-flex items-center gap-2 text-primary-600 font-bold hover:underline"
            >
              <span>📧</span>
              <span>hello@orso-story.com</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQSection