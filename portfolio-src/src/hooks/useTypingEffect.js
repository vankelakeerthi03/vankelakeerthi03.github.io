import { useEffect, useState } from 'react'

/**
 * Smooth typing and deleting animation hook that cycles through titles.
 */
export function useTypingEffect(words, { typeSpeed = 75, deleteSpeed = 42, pauseMs = 2100 } = {}) {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayedText, setDisplayedText] = useState(words[0] || '')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words || words.length === 0) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const currentWord = words[wordIndex % words.length]
    let timer

    if (!isDeleting && displayedText === currentWord) {
      timer = window.setTimeout(() => setIsDeleting(true), pauseMs)
    } else if (isDeleting && displayedText === '') {
      timer = window.setTimeout(() => {
        setIsDeleting(false)
        setWordIndex((prev) => (prev + 1) % words.length)
      }, 220)
    } else {
      const nextLength = displayedText.length + (isDeleting ? -1 : 1)
      timer = window.setTimeout(
        () => setDisplayedText(currentWord.slice(0, nextLength)),
        isDeleting ? deleteSpeed : typeSpeed,
      )
    }

    return () => window.clearTimeout(timer)
  }, [displayedText, isDeleting, wordIndex, words, typeSpeed, deleteSpeed, pauseMs])

  return displayedText
}
