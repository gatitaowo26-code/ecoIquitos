import { useEffect, useState } from 'react'

export function TypewriterText({
  text,
  active,
  delayMs = 0,
  intervalMs = 20,
  charsPerTick = 2,
  showCursor = true,
  className = '',
}) {
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (!active) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      const immediateTimer = window.setTimeout(() => {
        setVisibleCount(text.length)
      }, 0)
      return () => window.clearTimeout(immediateTimer)
    }

    let intervalId = null
    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setVisibleCount((prev) => {
          const next = Math.min(text.length, prev + charsPerTick)
          if (next >= text.length && intervalId !== null) {
            window.clearInterval(intervalId)
            intervalId = null
          }
          return next
        })
      }, intervalMs)
    }, delayMs)

    return () => {
      window.clearTimeout(startTimer)
      if (intervalId !== null) {
        window.clearInterval(intervalId)
      }
    }
  }, [active, text, delayMs, intervalMs, charsPerTick])

  const isTyping = active && visibleCount < text.length
  const displayedText = text.slice(0, visibleCount)

  return (
    <span className={`grid ${className}`}>
      <span className="sr-only">{text}</span>
      {/* Reserva el alto y ancho exactos del texto completo para evitar saltos de diseño */}
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 select-none">
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {displayedText}
        {showCursor && isTyping && (
          <span className="relative inline-block w-0 align-baseline">
            <span className="absolute bottom-[0.05em] left-0.5 h-[0.88em] w-[2.5px] animate-pulse rounded-full bg-[#40916C]" />
          </span>
        )}
      </span>
    </span>
  )
}
