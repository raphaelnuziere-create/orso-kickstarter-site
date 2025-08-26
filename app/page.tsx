'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import HeroSection from '@/components/HeroSection'
import ProblemSection from '@/components/ProblemSection'
import SolutionSection from '@/components/SolutionSection'
import AppDownloadSection from '@/components/AppDownloadSection'
import AppScreenshots from '@/components/AppScreenshots'
import ChildModeSection from '@/components/ChildModeSection'
import DemoSection from '@/components/DemoSection'
import PledgeSection from '@/components/PledgeSection'
import TeamSection from '@/components/TeamSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'
import Navigation from '@/components/Navigation'
import EmailPopup from '@/components/EmailPopup'
import ScrollProgress from '@/components/ScrollProgress'
import FloatingCTA from '@/components/FloatingCTA'
import Toaster from '@/components/Toaster'

export default function Home() {
  const [showEmailPopup, setShowEmailPopup] = useState(false)
  const { scrollYProgress } = useScroll()
  
  // Afficher la popup après 30 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!localStorage.getItem('emailCaptured')) {
        setShowEmailPopup(true)
      }
    }, 30000)
    
    return () => clearTimeout(timer)
  }, [])

  // Effet parallax pour le background
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])

  return (
    <>
      <ScrollProgress />
      <Navigation />
      <Toaster />
      
      {/* Background animé */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50" />
        <motion.div 
          style={{ y }}
          className="absolute inset-0"
        >
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
          <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />
        </motion.div>
      </div>

      <main className="relative">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <AppDownloadSection />
        <AppScreenshots />
        <ChildModeSection />
        <PledgeSection />
        <TeamSection />
        <FAQSection />
        <Footer />
      </main>

      <FloatingCTA />
      {showEmailPopup && <EmailPopup onClose={() => setShowEmailPopup(false)} />}
    </>
  )
}