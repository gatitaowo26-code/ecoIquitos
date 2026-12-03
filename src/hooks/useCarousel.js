import { useRef, useState } from 'react'

/**
 * Maneja el estado y los controles de teclado y gestos táctiles de un carrusel.
 */
export function useCarousel(totalSlides) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)

  const goToSlide = (index) => {
    const normalized = (index + totalSlides) % totalSlides
    setActiveIndex(normalized)
  }

  const goNext = () => goToSlide(activeIndex + 1)
  const goPrev = () => goToSlide(activeIndex - 1)

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    }
  }

  const handleTouchStart = (event) => {
    const touch = event.touches[0]
    touchStartX.current = touch.clientX
    touchStartY.current = touch.clientY
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null || touchStartY.current === null) return

    const touch = event.changedTouches[0]
    const deltaX = touch.clientX - touchStartX.current
    const deltaY = touch.clientY - touchStartY.current

    touchStartX.current = null
    touchStartY.current = null

    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext()
      } else {
        goPrev()
      }
    }
  }

  return {
    activeIndex,
    goToSlide,
    goNext,
    goPrev,
    handleKeyDown,
    handleTouchStart,
    handleTouchEnd,
  }
}

