import { useEffect, useState } from 'react'

const PARTICLE_COLORS = ['#40916C', '#74C69D', '#1D6A96', '#EAB308', '#2D6A4F']

export function ClickSparkles({ enabled }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    if (!enabled) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const handlePointerDown = (event) => {
      if (event.button !== 0) return

      const batchId = `${Date.now()}-${Math.random()}`
      const created = Array.from({ length: 5 }, (_, idx) => {
        const isHeart = idx % 2 === 0
        return {
          id: `${batchId}-${idx}`,
          x: event.clientX,
          y: event.clientY,
          driftX: Math.round((Math.random() - 0.5) * 64),
          riseY: Math.round(42 + Math.random() * 38),
          rot: Math.round((Math.random() - 0.5) * 32),
          color: PARTICLE_COLORS[(idx + Math.floor(Math.random() * 5)) % PARTICLE_COLORS.length],
          symbol: isHeart ? '♥' : '✦',
          size: isHeart ? 'text-sm' : 'text-xs',
        }
      })

      setParticles((prev) => [...prev.slice(-25), ...created])

      window.setTimeout(() => {
        setParticles((prev) => prev.filter((item) => !item.id.startsWith(batchId)))
      }, 980)
    }

    window.addEventListener('pointerdown', handlePointerDown)
    return () => window.removeEventListener('pointerdown', handlePointerDown)
  }, [enabled])

  if (!enabled || particles.length === 0) return null

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 overflow-hidden">
      {particles.map((particle) => (
        <span
          key={particle.id}
          style={{
            left: `${particle.x}px`,
            top: `${particle.y}px`,
            color: particle.color,
            '--drift-x': `${particle.driftX}px`,
            '--rise-y': `${particle.riseY}px`,
            '--rot': `${particle.rot}deg`,
          }}
          className={`animate-eco-particle fixed select-none font-bold drop-shadow-xs ${particle.size}`}
        >
          {particle.symbol}
        </span>
      ))}
    </div>
  )
}

