import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const STORIES = [
  {
    bg: '/stories_people.png',
    bgPos: '10% center',
    name: 'Amara K.',
    desc: 'Growing food in crisis zones while teaching young women sustainable farming.',
  },
  {
    bg: '/stories_people.png',
    bgPos: '25% center',
    name: 'Lena M.',
    desc: 'Fighting for equal education access in rural communities across three continents.',
  },
  {
    bg: '/story_rafiq.png',
    bgPos: 'center center',
    name: 'Rafiq Hasan, (19 y.o.)',
    desc: 'After a devastating flood, a young man in rural Bangladesh turned crisis into compassion — rescuing animals.',
  },
  {
    bg: '/stories_people.png',
    bgPos: '60% center',
    name: 'Fatima A.',
    desc: 'Youth climate activist connecting local drought stories to global policy change.',
  },
  {
    bg: '/story2.png',
    bgPos: '70% center',
    name: 'Mia Chen',
    desc: 'Building community networks for immigrant families across cities.',
  },
  {
    bg: '/stories_people.png',
    bgPos: '80% center',
    name: 'Yara S.',
    desc: 'Using storytelling to preserve indigenous knowledge for future generations.',
  },
  {
    bg: '/donate_bg.png',
    bgPos: '85% center',
    name: 'Aisha O.',
    desc: 'Empowering women entrepreneurs in West African markets through micro-lending.',
  },
]

/**
 * StoriesSection — "HERE OUR STORIES" section.
 *
 * Features:
 *  • GSAP scroll-reveal on heading and card strip
 *  • Framer Motion `layout` prop drives the card expand/collapse accordion
 *  • Clicking any card expands it to reveal name + description
 */
export default function StoriesSection() {
  const sectionRef = useRef(null)
  const [expandedIdx, setExpandedIdx] = useState(null) // none expanded initially

  useGSAP(
    () => {
      gsap.fromTo(
        '.stories-header',
        { y: 50, opacity: 0 },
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
        '.story-card',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.08,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.story-cards-wrapper',
            start: 'top 80%',
          },
        }
      )
    },
    { scope: sectionRef }
  )

  return (
    <section className="stories-section" id="stories" ref={sectionRef}>
      {/* ── Header ── */}
      <div className="section-header stories-header">
        <h2 className="section-title">
          Here Our <span className="accent">Stories</span>
        </h2>
        <p className="section-subtitle">
          Real voices from the front lines of change. These are the people shaping their
          communities — and the future.
        </p>
      </div>

      {/* ── Story card accordion ── */}
      <div className="story-cards-wrapper" onMouseLeave={() => setExpandedIdx(null)}>
        {STORIES.map((story, i) => (
          <StoryCard
            key={i}
            story={story}
            isExpanded={expandedIdx === i}
            onMouseEnter={() => setExpandedIdx(i)}
            onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}
          />
        ))}
      </div>

      {/* ── CTA buttons ── */}
      <div className="stories-buttons">
        <motion.button
          className="btn-primary"
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <span>Tell My Story</span>
        </motion.button>
        <motion.button
          className="btn-secondary"
          whileHover={{ scale: 1.06, y: -3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
        >
          <span>See All Stories</span>
        </motion.button>
      </div>
    </section>
  )
}

/* ── Internal: individual story card ── */
function StoryCard({ story, isExpanded, onMouseEnter, onClick }) {
  const cardRef = useRef(null)

  useEffect(() => {
    if (isExpanded && cardRef.current) {
      // Only scroll on smaller screens where we have horizontal overflow
      if (window.innerWidth <= 768) {
        // Use setTimeout to allow the layout transition to start before calculating position
        setTimeout(() => {
          cardRef.current.scrollIntoView({
            behavior: 'smooth',
            inline: 'center',
            block: 'nearest',
          })
        }, 50)
      }
    }
  }, [isExpanded])

  return (
    <motion.article
      ref={cardRef}
      className={`story-card ${isExpanded ? 'expanded' : ''}`}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      layout
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      aria-expanded={isExpanded}
    >
      {/* Background photo */}
      <div
        className="story-card-img"
        style={{
          backgroundImage: `url('${story.bg}')`,
          backgroundPosition: story.bgPos,
        }}
      />

      {/* Dark gradient overlay — visible only when expanded */}
      <div className="story-card-overlay" />

      {/* Arrow button */}
      <button className="story-card-arrow" aria-label={`Read ${story.name}'s story`}>
        ↗
      </button>

      {/* Name + description — slide up when expanded */}
      <div className="story-card-content">
        <p className="story-card-name">{story.name}</p>
        <p className="story-card-desc">{story.desc}</p>
      </div>

      {/* Decorative hand emoji */}
      <span className="story-card-hand" aria-hidden="true">🤝</span>
    </motion.article>
  )
}
