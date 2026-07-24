import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

const AMOUNTS = [10, 15, 25, 50, 100, 500]

/**
 * DonateSection — donation form over a parallax orange background.
 *
 * Features:
 *  • Parallax background image via GSAP scrub
 *  • White form card slides up on scroll enter
 *  • One-Time / Monthly tab toggle
 *  • Amount grid with selected-state highlight
 *  • Custom amount input
 *  • Transaction-fee checkbox
 *  • "HELP VOICES BE HEARD" footer text
 */
export default function DonateSection() {
  const sectionRef = useRef(null)
  const bgRef = useRef(null)

  const [activeTab, setActiveTab] = useState('one-time')
  const [selectedAmount, setSelectedAmount] = useState(15)
  const [customAmount, setCustomAmount] = useState('')
  const [coverFees, setCoverFees] = useState(false)

  useGSAP(
    () => {
      // Parallax background
      gsap.to(bgRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Form card entrance
      gsap.fromTo(
        '.donate-form-card',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        }
      )

      // Footer text
      gsap.fromTo(
        '.donate-title',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.donate-footer',
            start: 'top 85%',
          },
        }
      )
    },
    { scope: sectionRef }
  )

  const handleAmountSelect = (amt) => {
    setSelectedAmount(amt)
    setCustomAmount('')
  }

  return (
    <section className="donate-section" id="donate" ref={sectionRef}>
      {/* ── Background ── */}
      <div className="donate-bg" ref={bgRef} />
      <div className="donate-bg-overlay" />

      {/* ── Form card ── */}
      <DonateFormCard
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedAmount={selectedAmount}
        onSelectAmount={handleAmountSelect}
        customAmount={customAmount}
        onCustomAmount={(v) => { setCustomAmount(v); setSelectedAmount(null) }}
        coverFees={coverFees}
        onToggleFees={() => setCoverFees((p) => !p)}
      />

      {/* ── Footer copy ── */}
      <div className="donate-footer">
        <h2 className="donate-title">Help Voices Be Heard</h2>
        <p className="donate-desc">
          We need your help to keep telling stories that matter. Voices United runs on
          community support — even $10 a month makes a real difference.
        </p>
      </div>
    </section>
  )
}

/* ── Internal: the white card ── */
function DonateFormCard({
  activeTab, setActiveTab,
  selectedAmount, onSelectAmount,
  customAmount, onCustomAmount,
  coverFees, onToggleFees,
}) {
  return (
    <div className="donate-form-card">
      <h3 className="donate-form-title">Choose Donate</h3>

      {/* Tab switch */}
      <div className="donate-tabs" role="tablist">
        {['one-time', 'monthly'].map((tab) => (
          <button
            key={tab}
            role="tab"
            aria-selected={activeTab === tab}
            className={`donate-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'one-time' ? 'One-Time' : 'Monthly'}
          </button>
        ))}
      </div>

      {/* Preset amounts */}
      <div className="amount-grid">
        {AMOUNTS.map((amt) => (
          <motion.button
            key={amt}
            className={`amount-btn ${selectedAmount === amt ? 'selected' : ''}`}
            onClick={() => onSelectAmount(amt)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            ${amt}
          </motion.button>
        ))}
      </div>

      {/* Custom amount input */}
      <div className="donate-input-row">
        <span className="donate-input-prefix">$</span>
        <input
          className="donate-input"
          type="number"
          placeholder="OTHER"
          value={customAmount}
          min="1"
          onChange={(e) => onCustomAmount(e.target.value)}
          aria-label="Custom donation amount"
        />
        <span className="donate-input-suffix">USD</span>
      </div>

      {/* Cover fees */}
      <div className="donate-checkbox-row">
        <input
          type="checkbox"
          className="donate-checkbox"
          id="cover-fees"
          checked={coverFees}
          onChange={onToggleFees}
        />
        <label className="donate-checkbox-label" htmlFor="cover-fees">
          Yes, I generously add $0.75 each month to cover the transaction fees.
        </label>
      </div>

      {/* Submit */}
      <motion.button
        className="donate-now-btn"
        animate={{ opacity: coverFees ? 1 : 0.55 }}
        whileHover={{ scale: 1.03, y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      >
        <span>Donate Now</span>
      </motion.button>
    </div>
  )
}
