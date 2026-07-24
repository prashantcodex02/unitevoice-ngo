import { useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import MagneticWrap from '../components/MagneticWrap'

gsap.registerPlugin(ScrollTrigger)

const NEWS_ITEMS = [
  {
    thumb: '/news_thumb1.png',
    tag: 'Foundation Updates',
    text: 'We amplify the voices of people the world too often ignore...',
  },
  {
    thumb: '/news_thumb2.png',
    tag: 'Education Access',
    text: 'A mobile classroom reaches its 100th child in post-conf...',
  },
  {
    thumb: '/news_thumb3.png',
    tag: 'Climate & Justice',
    text: 'Youth activists in Kenya turn drought stories into policy ch...',
  },
]

/**
 * HeroSection — exact match to the reference design.
 *
 * Layout (top → bottom):
 *  1. Full-viewport height, cream background
 *  2. "VOICES UNITED" text with photo collage clipped inside letters
 *     — fills full viewport width via 20.5vw font-size
 *  3. "DONATE" + "TELL MY STORY" pill buttons centered below
 *  4. News strip pinned to bottom with 3 items
 */
export default function HeroSection() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const buttonsRef = useRef(null)
  const newsRef = useRef(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.15 })

      // Title entrance: slides up + fades in
      tl.fromTo(
        titleRef.current,
        { y: 80, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'expo.out' }
      )
        .fromTo(
          buttonsRef.current,
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          '-=0.6'
        )
        .fromTo(
          newsRef.current,
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out' },
          '-=0.45'
        )

      // Parallax effect removed as requested
    },
    { scope: heroRef }
  )

  return (
    <section className="hero" id="home" ref={heroRef}>

      {/* ── Giant clipped title with Video ── */}
      <div className="hero-title-wrapper" ref={titleRef}>
        <video 
          className="hero-title-video" 
          src="/children.mp4" 
          poster="/children_bg.png"
          autoPlay loop muted playsInline 
        />
        <div className="hero-title-knockout">
          <span className="hero-title-clip">VOICES</span>
          <span className="hero-title-clip">UNITED</span>
        </div>
        <div className="hero-title-tint" />
      </div>

      {/* ── CTA Buttons ── */}
      <div className="hero-buttons" ref={buttonsRef}>
        <motion.button
          id="hero-donate-btn"
          className="btn-primary"
          whileHover={{ scale: 1.07, y: -3 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16 }}
        >
          <span>Donate</span>
        </motion.button>

        <motion.button
          id="hero-story-btn"
          className="btn-secondary"
          whileHover={{ scale: 1.07, y: -3 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16 }}
        >
          <span>Tell My Story</span>
        </motion.button>
      </div>

      {/* ── Bottom news strip ── */}
      <div className="news-strip" ref={newsRef}>
        <div className="news-items">
          {NEWS_ITEMS.map((item, i) => (
            <NewsItem key={i} index={i} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Individual news card ── */
function NewsItem({ thumb, tag, text, index }) {
  // Delay calculation for staggered scroll-in
  const delay = index !== undefined ? index * 0.15 : 0;

  return (
    <motion.div 
      className="news-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: delay, ease: 'easeOut' }}
    >
      <img
        className="news-thumb"
        src={thumb}
        alt={tag}
        loading="lazy"
        onError={(e) => { e.target.src = '/hero_portrait.png' }}
      />
      <div className="news-content">
        <p className="news-tag">{tag}</p>
        <p className="news-text">{text}</p>
      </div>
      <motion.button
        className="news-arrow"
        aria-label={`Read: ${tag}`}
        whileHover={{ rotate: 45, scale: 1.12 }}
        transition={{ duration: 0.22 }}
      >
        ↗
      </motion.button>
    </motion.div>
  )
}
