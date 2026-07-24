import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import MagneticWrap from './MagneticWrap'

/**
 * Navbar — exactly matches the reference screenshot.
 *
 * Layout:  [Logo]  ···  [PROGRAMS  BLOG&ADVOCACY  STORIES  CONTACT]  ···  [🌐 EN▾]  [DONATE]
 *
 * Behaviour:
 *  • Transparent on cream-bg sections
 *  • Frosted-glass when scrolled
 *  • Dark glass when over dark sections (advocacy / donate)
 *  • Nav link text scramble on hover
 *  • Magnetic donate button
 */
export default function Navbar({ darkMode }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = ['Programs', 'Blog & Advocacy', 'Stories', 'Contact']

  return (
    <nav
      className={[
        'navbar',
        scrolled ? 'scrolled' : '',
        darkMode ? 'dark-mode' : '',
      ].join(' ')}
    >
      {/* ── Hamburger (mobile only) ── */}
      <button className="hamburger-btn" aria-label="Menu">
        <span className="hamburger-line" />
        <span className="hamburger-line" />
        <span className="hamburger-line" />
      </button>

      {/* ── Logo ── */}
      <a href="#home" className="nav-logo" aria-label="Voices United home">
        <LogoBadge />
        <span className="logo-text" style={{ marginLeft: '4px' }}>VOICES UNITED</span>
      </a>

      {/* ── Nav Links (centred) ── */}
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item}>
            <ScrambleLink label={item} />
          </li>
        ))}
      </ul>

      {/* ── Right side ── */}
      <div className="nav-right">
        <MagneticWrap strength={0.28}>
          <button className="lang-btn" aria-label="Select language">
            <GlobeIcon />
            <span>EN</span>
            <span style={{ fontSize: 10, marginLeft: 1 }}>▾</span>
          </button>
        </MagneticWrap>

        <MagneticWrap strength={0.42}>
          <motion.button
            id="nav-donate-btn"
            className="donate-btn"
            whileTap={{ scale: 0.93 }}
          >
            <span>Donate</span>
          </motion.button>
        </MagneticWrap>
      </div>
    </nav>
  )
}

/* ── Circular Logo Badge ── */
function LogoBadge() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="var(--orange)" aria-hidden="true">
      <rect x="2" y="6" width="2.5" height="12" rx="1.25" />
      <rect x="6.5" y="3" width="2.5" height="18" rx="1.25" />
      <rect x="11" y="1" width="2.5" height="22" rx="1.25" />
      <rect x="15.5" y="3" width="2.5" height="18" rx="1.25" />
      <rect x="20" y="6" width="2.5" height="12" rx="1.25" />
    </svg>
  )
}

/* ── Nav link with character-scramble on hover ── */
const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ&'

function ScrambleLink({ label }) {
  const upper = label.toUpperCase()
  const [text, setText] = useState(upper)
  let animRef = null

  const scramble = () => {
    clearInterval(animRef)
    let iter = 0
    animRef = setInterval(() => {
      setText(
        upper
          .split('')
          .map((ch, i) =>
            i < iter
              ? upper[i]
              : ch === ' '
              ? ' '
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join('')
      )
      iter += 0.7
      if (iter > upper.length) {
        clearInterval(animRef)
        setText(upper)
      }
    }, 35)
  }

  return (
    <a
      href={`#${label.toLowerCase().replace(/[\s&]+/g, '-')}`}
      className="nav-link"
      onMouseEnter={scramble}
      style={{ minWidth: `${upper.length * 8.5}px`, display: 'inline-block', textAlign: 'center' }}
    >
      {text}
    </a>
  )
}

/* ── Globe SVG ── */
function GlobeIcon() {
  return (
    <svg
      width="15"
      height="15"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      <path d="M2 12h20" />
    </svg>
  )
}
