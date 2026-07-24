import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

// ── Bootstrap GSAP plugins once ──────────────────────────────────────────────
gsap.registerPlugin(ScrollTrigger, useGSAP)

// ── Shared components ─────────────────────────────────────────────────────────
import LoadingScreen  from './components/LoadingScreen'
import Navbar         from './components/Navbar'

// ── Page sections (in render order) ──────────────────────────────────────────
import HeroSection     from './sections/HeroSection'

import ImpactSection   from './sections/ImpactSection'
import StoriesSection  from './sections/StoriesSection'
import WhatWeDoSection from './sections/WhatWeDoSection'
import DonateSection   from './sections/DonateSection'
import JoinSection     from './sections/JoinSection'
import Footer          from './sections/Footer'

// ── Custom hooks ──────────────────────────────────────────────────────────────
import useDarkNav from './hooks/useDarkNav'

/**
 * App — root component.
 *
 * Responsibilities (only):
 *  1. Show <LoadingScreen> until ready, then fade in the page
 *  2. Mount <CustomCursor> globally
 *  3. Compute dark-nav state → pass to <Navbar>
 *  4. Compose all sections in order
 */
export default function App() {
  const [loaded, setLoaded] = useState(false)
  const isDark = useDarkNav()

  return (
    <AnimatePresence mode="wait">
      {!loaded ? (
        <LoadingScreen key="loader" onComplete={() => setLoaded(true)} />
      ) : (
        <motion.div
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        >
          <Navbar darkMode={isDark} />

          <main>
            <HeroSection />

            <ImpactSection />
            <StoriesSection />
            <WhatWeDoSection />
            <DonateSection />
            <JoinSection />
          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
