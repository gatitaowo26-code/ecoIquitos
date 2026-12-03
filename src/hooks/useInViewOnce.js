import { useEffect, useRef, useState } from 'react'

export function useInViewOnce(threshold = 0.2) {
  const ref = useRef(null)
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element || hasEntered) return

    if (typeof window.IntersectionObserver !== 'function') {
      const fallbackTimer = window.setTimeout(() => setHasEntered(true), 0)
      return () => window.clearTimeout(fallbackTimer)
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [hasEntered, threshold])

  return [ref, hasEntered]
}

