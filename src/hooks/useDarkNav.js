import { useEffect, useState } from 'react'

/**
 * Tracks whether the viewport is currently over a "dark" section
 * (advocacy or donate) so the Navbar can switch to dark-mode styles.
 */
export default function useDarkNav() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const darkSectionIds = ['advocacy', 'donate']

    const checkDark = () => {
      const anyDark = darkSectionIds.some((id) => {
        const el = document.getElementById(id)
        if (!el) return false
        const { top, bottom } = el.getBoundingClientRect()
        return top < window.innerHeight * 0.5 && bottom > 0
      })
      setIsDark(anyDark)
    }

    window.addEventListener('scroll', checkDark, { passive: true })
    checkDark()
    return () => window.removeEventListener('scroll', checkDark)
  }, [])

  return isDark
}
