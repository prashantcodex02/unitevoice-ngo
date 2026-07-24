import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

/**
 * AdvocacySection — full-viewport parallax image section.
 *
 * Features:
 *  • Background image with GSAP parallax scrub
 *  • Cause tags ("EQUAL RIGHTS", "CHILD PROTECTION") stagger-in on scroll
 *  • Bold hero title overlays at the bottom
 */
export default function AdvocacySection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  useGSAP(
    () => {
      // Parallax — bg moves slower than scroll
      gsap.to(bgRef.current, {
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Staggered cause tags
      gsap.fromTo(
        '.advocacy-tag',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )

      // Main title
      gsap.fromTo(
        '.advocacy-title',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section className="advocacy-section" id="advocacy" ref={sectionRef}>
      <div className="advocacy-bg" ref={bgRef} />
      <div className="advocacy-overlay" />

      <div className="advocacy-content">
        <div className="advocacy-tags">
          <p className="advocacy-tag">Equal Rights</p>
          <p className="advocacy-tag">Child Protection</p>
        </div>
        <h2 className="advocacy-title">Save Planet</h2>
      </div>
    </section>
  )
}
