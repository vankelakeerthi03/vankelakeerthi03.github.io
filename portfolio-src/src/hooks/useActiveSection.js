import { useEffect, useState } from 'react'

/**
 * Tracks the currently active section ID while scrolling so the sticky navbar
 * can animate its active neon indicator accurately.
 */
export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home')

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight * 0.34
      let current = sectionIds[0] || 'home'

      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (!el) continue
        if (el.offsetTop <= scrollPosition) {
          current = id
        }
      }

      // Snap to last section when user reaches bottom of page
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = sectionIds[sectionIds.length - 1]
      }

      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [sectionIds])

  return activeSection
}
