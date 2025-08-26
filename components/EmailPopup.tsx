'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface EmailPopupProps {
  onClose: () => void
}

const EmailPopup = ({ onClose }: EmailPopupProps) => {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      // Sauvegarder l'email (vous pouvez ajouter votre logique ici)
      localStorage.setItem('emailCaptured', 'true')
      setSubmitted(true)
      setTimeout(() => {
        onClose()
      }, 2000)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-white rounded-3xl p-8 max-w-md w-full relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
          
          {!submitted ? (
            <>
              <div className="text-center mb-6">
                <span className="text-6xl">🐻</span>
                <h3 className="text-2xl font-bold mt-4 mb-2">
                  Ne ratez pas le lancement !
                </h3>
                <p className="text-gray-600">
                  Soyez les premiers informés et bénéficiez de -50% en early bird
                </p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full button-primary"
                >
                  Me prévenir du lancement 🚀
                </button>
              </form>
              
              <p className="text-xs text-gray-500 text-center mt-4">
                Pas de spam, promis ! Uniquement des nouvelles d'Orso
              </p>
            </>
          ) : (
            <div className="text-center py-8">
              <span className="text-6xl">✅</span>
              <h3 className="text-2xl font-bold mt-4">Merci !</h3>
              <p className="text-gray-600 mt-2">
                Vous serez parmi les premiers informés
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default EmailPopup