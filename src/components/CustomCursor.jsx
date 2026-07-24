import { useEffect, useRef } from 'react'

/**
 * CustomCursor — branded dot + ring follower.
 *
 * Features:
 *  • Dot snaps instantly to cursor position
 *  • Ring lerp-follows with a lag for a luxurious feel
 *  • Both elements grow when hovering interactive elements
 */
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const mouse = useRef({ x: -100, y: -100 })
  const ring = useRef({ x: -100, y: -100 })
  const raf = useRef(null)

  useEffect(() => {
    // Move dot immediately
    const onMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY }
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px'
        dotRef.current.style.top = e.clientY + 'px'
      }
    }

    // Hover state — grow on interactive targets
    const onEnter = () => {
      dotRef.current?.classList.add('hover')
      ringRef.current?.classList.add('hover')
    }
    const onLeave = () => {
      dotRef.current?.classList.remove('hover')
      ringRef.current?.classList.remove('hover')
    }

    const attachHoverListeners = () => {
      const targets = document.querySelectorAll(
        'a, button, [role="button"], .story-card, .program-card, .news-item, .impact-card, .join-portrait-wrap'
      )
      targets.forEach((el) => {
        el.addEventListener('mouseenter', onEnter)
        el.addEventListener('mouseleave', onLeave)
      })
      return targets
    }

    // Lag ring follow
    const animate = () => {
      ring.current.x += (mouse.current.x - ring.current.x) * 0.1
      ring.current.y += (mouse.current.y - ring.current.y) * 0.1
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x + 'px'
        ringRef.current.style.top = ring.current.y + 'px'
      }
      raf.current = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    const targets = attachHoverListeners()
    raf.current = requestAnimationFrame(animate)

    // Re-attach after DOM updates (e.g. after loading screen)
    const observer = new MutationObserver(() => attachHoverListeners())
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
      observer.disconnect()
      targets.forEach((el) => {
        el.removeEventListener('mouseenter', onEnter)
        el.removeEventListener('mouseleave', onLeave)
      })
    }
  }, [])

  return (
    <>
      <div className="cursor" ref={dotRef} />
      <div className="cursor-follower" ref={ringRef} />
    </>
  )
}
