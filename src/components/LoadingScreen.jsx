import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * LoadingScreen — animated intro overlay.
 * Shows the brand name with a letter-stagger entrance and a live progress bar.
 *
 * Props:
 *  onComplete {function} — called once the bar reaches 100 %
 */
export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const brand = 'VOICES UNITED'

  useEffect(() => {
    let current = 0
    const tick = setInterval(() => {
      current += Math.random() * 18 + 5
      if (current >= 100) {
        current = 100
        clearInterval(tick)
        setTimeout(onComplete, 400)
      }
      setProgress(Math.min(current, 100))
    }, 80)
    return () => clearInterval(tick)
  }, [onComplete])

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Animated logo waves */}
      <div className="logo-waves" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="logo-wave-bar" />
        ))}
      </div>

      {/* Letter-by-letter stagger */}
      <div className="loading-text" aria-label={brand}>
        {brand.split('').map((ch, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </motion.span>
        ))}
      </div>

      {/* Progress bar */}
      <div className="loading-bar-container" role="progressbar" aria-valuenow={Math.round(progress)}>
        <div className="loading-bar" style={{ width: `${progress}%` }} />
      </div>
    </motion.div>
  )
}
