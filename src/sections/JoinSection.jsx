import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

/**
 * JoinSection — "JOIN THE VOICES UNITED" email subscription section.
 *
 * Features:
 *  • Big headline with GSAP clip-path reveal (curtain slide up)
 *  • Oval portrait cutout from the community
 *  • Animated email input that grows on focus
 *  • Framer Motion entrance
 */
export default function JoinSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.join-title',
        { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' },
        {
          y: 0, opacity: 1,
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.1, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        }
      )

      gsap.fromTo(
        '.join-portrait-wrap',
        { scale: 0.8, opacity: 0 },
        {
          scale: 1, opacity: 1, duration: 1,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.join-portrait-wrap', start: 'top 82%' },
        }
      )

      gsap.fromTo(
        '.join-input-row',
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.join-input-row', start: 'top 88%' },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section className="join-section" ref={sectionRef} id="join">
      <h2 className="join-title">Join the Voices United</h2>

      {/* Oval portrait */}
      <div className="join-portrait-wrap">
        <img
          src="/story2.png"
          alt="Community member"
          className="join-portrait"
          loading="lazy"
        />
      </div>

      {/* Email subscription */}
      <motion.div
        className="join-input-row"
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <input
          type="email"
          className="join-input"
          placeholder="Your email.."
          aria-label="Email subscription"
        />
        <button className="join-submit">Subscribe</button>
      </motion.div>
    </section>
  )
}
