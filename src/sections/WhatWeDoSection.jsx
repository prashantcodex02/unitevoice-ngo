import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const PROGRAMS = [
  {
    title: 'Helping Voices Be Heard',
    desc: 'We train people to tell their own stories — with dignity, safety, and reach.',
    image: '/activist_hands.png',
  },
  {
    title: 'Creating Spaces to Learn',
    desc: 'Our workshops help communities advocate, organize, and protect their rights.',
    image: '/what_we_do.png',
  },
  {
    title: 'Turning Words Into Action',
    desc: 'Local voices into global conversations — through campaigns, reports, engagement.',
    image: '/children_bg.png',
  },
]

/**
 * WhatWeDoSection — orange-background program showcase.
 *
 * Features:
 *  • Full-bleed orange (#E8522A) background
 *  • 3 program cards: two glassmorphic + one with real photo
 *  • GSAP stagger entrance with expo easing
 *  • Hover lift + scale effect (CSS)
 */
export default function WhatWeDoSection() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.whatwedo-header',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        }
      )

      gsap.fromTo(
        '.program-card',
        { y: 80, opacity: 0, scale: 0.92 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.program-cards',
            start: 'top 80%',
          },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section className="what-we-do" id="programs" ref={sectionRef}>
      {/* ── Header ── */}
      <div className="section-header whatwedo-header">
        <h2 className="section-title" style={{ color: 'white' }}>What We Do</h2>
        <p className="section-subtitle" style={{ color: 'rgba(255,255,255,0.8)' }}>
          We support communities through storytelling, education, and advocacy —
          turning lived experience into lasting change.
        </p>
      </div>

      {/* ── Cards ── */}
      <div className="program-cards">
        {PROGRAMS.map((prog, i) => (
          <ProgramCard key={i} program={prog} />
        ))}
      </div>
    </section>
  )
}

/* ── Internal: single program card ── */
function ProgramCard({ program }) {
  const cardRef = useRef(null)
  const { contextSafe } = useGSAP({ scope: cardRef })

  const onEnter = contextSafe(() => {
    const tl = gsap.timeline()
    tl.to('.title-word', {
      y: '0%',
      rotation: 0,
      stagger: { amount: 0.15 },
      duration: 0.8,
      ease: 'expo.out',
    }, 0)
    tl.to('.desc-word', {
      y: '0%',
      rotation: 0,
      stagger: { amount: 0.15 },
      duration: 0.8,
      ease: 'expo.out',
    }, 0.1) // start slightly after title
  })

  const onLeave = contextSafe(() => {
    const tl = gsap.timeline()
    tl.to('.desc-word', {
      y: '110%',
      rotation: 3,
      stagger: { amount: 0.1 },
      duration: 0.5,
      ease: 'power3.in',
    }, 0)
    tl.to('.title-word', {
      y: '110%',
      rotation: 3,
      stagger: { amount: 0.1 },
      duration: 0.5,
      ease: 'power3.in',
    }, 0.05)
  })

  // Helper to wrap words for mask-based reveal
  const renderWords = (text, wordClass) => {
    return text.split(' ').map((word, i) => (
      <span 
        key={i} 
        style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', marginRight: '0.25em', paddingBottom: '4px', paddingTop: '4px', marginTop: '-4px' }}
      >
        <span 
          className={wordClass} 
          style={{ display: 'inline-block', transform: 'translateY(110%) rotate(3deg)', transformOrigin: 'top left', willChange: 'transform' }}
        >
          {word}
        </span>
      </span>
    ))
  }

  return (
    <article 
      className="program-card" 
      ref={cardRef}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
    >
      <div
        className="program-card-bg"
        style={{ backgroundImage: `url('${program.image}')` }}
      />
      <div className="program-card-overlay" />

      {/* Arrow */}
      <div className="program-card-arrow" aria-hidden="true">↗</div>

      {/* Text */}
      <div className="program-card-content">
        <h3 className="program-card-title">
          {renderWords(program.title, 'title-word')}
        </h3>
        <p className="program-card-desc">
          {renderWords(program.desc, 'desc-word')}
        </p>
      </div>
    </article>
  )
}
