import { useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  {
    end: 1200,
    suffix: '+',
    label: 'Stories Shared',
    desc: 'We helped communities document and share their lived experiences with the world.',
    icon: '📖',
  },
  {
    end: 70,
    suffix: '+',
    label: 'Programs Funded',
    desc: 'We back local solutions that change lives — from classrooms to courtrooms.',
    icon: '🌱',
  },
  {
    end: 3200,
    suffix: '+',
    label: 'Children Safe',
    desc: 'We supported local shelters and trained community leaders in child protection.',
    icon: '🛡️',
  },
]

/**
 * ImpactSection — animated counting statistics.
 *
 * Features:
 *  • Counter animates from near-zero to final value on scroll enter
 *  • Each card has a 3D tilt effect driven by mouse position
 *  • GSAP stagger entrance
 */
export default function ImpactSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.impact-header',
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        }
      )
      gsap.fromTo(
        '.impact-card',
        { y: 70, opacity: 0, scale: 0.93 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.14, duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.impact-grid', start: 'top 82%' },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section className="impact-section" ref={sectionRef} id="impact">
      <div className="section-header impact-header">
        <h2 className="section-title">
          Our Impact <span className="accent" style={{ whiteSpace: 'nowrap' }}>In Action</span>
        </h2>
        <p className="impact-subtitle">
          Voices United supports grassroots leaders, educators, and advocates who fight for
          equity, dignity, and justice.
        </p>
      </div>

      <div className="impact-grid">
        {STATS.map((stat, i) => (
          <ImpactCard key={i} stat={stat} />
        ))}
      </div>
    </section>
  )
}

/* ── Internal: tilt card with counting number ── */
function ImpactCard({ stat }) {
  const cardRef = useRef(null)
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(false)

  // Start counter when card enters viewport
  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true)
          animateCount(stat.end, setCount)
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [started, stat.end])

  // 3D tilt on mouse move
  const onMouseMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const rx = ((e.clientY - cy) / (rect.height / 2)) * -8
    const ry = ((e.clientX - cx) / (rect.width / 2)) * 8
    el.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`
  }
  const onMouseLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = ''
  }

  return (
    <div
      className="impact-card tilt-card"
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      <div className="impact-icon">{stat.icon}</div>
      <div className="impact-number">
        {count.toLocaleString()}{stat.suffix}
      </div>
      <div className="impact-label">{stat.label}</div>
      <p className="impact-desc">{stat.desc}</p>
    </div>
  )
}

/* ── Utility: animate a number from near-zero to target ── */
function animateCount(target, setter) {
  const start = Math.floor(target * 0.8)
  const duration = 1800
  const startTime = performance.now()

  const step = (now) => {
    const elapsed = now - startTime
    const progress = Math.min(elapsed / duration, 1)
    const eased = 1 - Math.pow(1 - progress, 3) // ease-out-cubic
    setter(Math.floor(start + (target - start) * eased))
    if (progress < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}
