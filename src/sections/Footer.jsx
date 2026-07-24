import { useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const NAV_COLS = [
  {
    title: 'Community',
    links: ['Staff', 'Community', 'Career', 'Contact Us'],
  },
  {
    title: 'Engage',
    links: ['Our Mentors', 'Become A Speaker', 'Request Your Story', 'Private Engagements'],
  },
  {
    title: 'Support',
    links: ['Donate', 'Become A Member', 'Sponsorship', 'Become A Volunteer'],
  },
]

const SOCIALS = [
  { label: 'Instagram', icon: '◎' },
  { label: 'Twitter / X', icon: 'X' },
  { label: 'Facebook', icon: 'f' },
  { label: 'LinkedIn', icon: 'in' },
]

export default function Footer() {
  const footerRef = useRef(null)

  useGSAP(
    () => {
      gsap.fromTo(
        '.footer-outline-text',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: footerRef.current, start: 'top 85%' },
        }
      )

      gsap.fromTo(
        '.footer-grid > *',
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: '.footer-grid', start: 'top 88%' },
        }
      )
    },
    { scope: footerRef }
  )

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <div className="nav-logo">
            <div className="logo-waves" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="logo-wave-bar" />
              ))}
            </div>
            <span className="logo-text">VOICES UNITED</span>
          </div>
        </div>

        {/* Columns */}
        <div className="footer-grid">
          {NAV_COLS.map((col) => (
            <FooterCol key={col.title} links={col.links} />
          ))}
        </div>
      </div>

      {/* Massive outline headline */}
      <div className="footer-outline-text" aria-hidden="true">
        STORIES THAT SPEAK. ACTIONS THAT COUNT.
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <p className="footer-copy">All Rights Reserved 2025</p>
        </div>
        
        <div className="footer-socials">
          {SOCIALS.map(({ label, icon }) => (
            <a key={label} href="#" className="social-btn" aria-label={label}>
              {icon}
            </a>
          ))}
        </div>

        <div className="footer-bottom-right">
          <a href="#" className="footer-chat-btn" aria-label="Chat">
            💬
          </a>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ links }) {
  return (
    <div>
      <ul className="footer-links">
        {links.map((link) => (
          <li key={link}>
            <FlipLink href="#">{link}</FlipLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

function FlipLink({ children, href }) {
  return (
    <a href={href} className="footer-link flip-link">
      <span className="flip-text-inner">
        {children.split('').map((char, i) => (
          <span
            key={i}
            className="flip-char"
            data-char={char === ' ' ? '\u00A0' : char}
            style={{ transitionDelay: `${i * 0.015}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </a>
  )
}
