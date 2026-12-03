import { useState } from 'react'
import { useInViewOnce } from '../hooks/useInViewOnce'

const CONCEPT_BRANCHES = [
  {
    id: 'reduce',
    label: 'Reduce',
    description:
      'Disminuye el consumo de plásticos y otros productos de un solo uso, y evita generar basura innecesaria.',
    pillClass: 'border-[#1B4332]/35 bg-[#D8F3DC] text-[#0F2A1E]',
    badgeClass: 'border-[#1B4332]/20 bg-[#EBF7EE]',
    badgeActiveClass: 'border-[#40916C]/60 bg-[#D8F3DC]',
  },
  {
    id: 'reutiliza',
    label: 'Reutiliza',
    description:
      'Da un nuevo uso a los objetos y materiales antes de desecharlos, como frascos, bolsas o envases.',
    pillClass: 'border-[#1B4332]/35 bg-[#C7EBD0] text-[#0F2A1E]',
    badgeClass: 'border-[#1D6A96]/20 bg-[#EAF5F9]',
    badgeActiveClass: 'border-[#1D6A96]/55 bg-[#D4ECF5]',
  },
  {
    id: 'recicla',
    label: 'Recicla',
    description:
      'Deposita correctamente los residuos en los contenedores de reciclaje (papel, plástico, vidrio y metal).',
    pillClass: 'border-[#1B4332]/35 bg-[#D8F3DC] text-[#0F2A1E]',
    badgeClass: 'border-[#6F4E37]/20 bg-[#F5EFE6]',
    badgeActiveClass: 'border-[#6F4E37]/50 bg-[#EDE2D1]',
  },
]

const STEP_DELAY_CLASSES = [
  '[--step-delay:100ms]',
  '[--step-delay:220ms]',
  '[--step-delay:340ms]',
]

function BranchIllustration({ id }) {
  if (id === 'reduce') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
        <path
          d="M16 17v-3a8 8 0 0 1 16 0v3"
          stroke="#1B4332"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M11 17h26l-2.2 21.5a3 3 0 0 1-3 2.7H16.2a3 3 0 0 1-3-2.7L11 17Z"
          fill="#D8F3DC"
          stroke="#1B4332"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M29.5 23.5c-5.2.4-8.8 3.6-9.2 8.7 5.2-.3 8.8-3.5 9.2-8.7Z"
          fill="#40916C"
          stroke="#143326"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 34c2-2 4.3-3.8 7-5.3"
          stroke="#143326"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  if (id === 'reutiliza') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
        <rect
          x="16"
          y="16"
          width="16"
          height="5"
          rx="2"
          fill="#CFEAF4"
          stroke="#1D6A96"
          strokeWidth="2.2"
        />
        <path
          d="M14 23a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4V23Z"
          fill="#E8F6FA"
          stroke="#1D6A96"
          strokeWidth="2.4"
        />
        <path d="M14 33h20v4a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4v-4Z" fill="#B7E4C7" opacity="0.85" />
        <path d="M24 27V11" stroke="#1B4332" strokeWidth="2.4" strokeLinecap="round" />
        <path
          d="M24 14c0-4.2 3.3-6.8 7.5-7-.3 4.2-3.1 6.8-7.5 7Z"
          fill="#40916C"
          stroke="#143326"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M24 16.5c0-3.5-2.8-5.6-6.2-5.8.2 3.5 2.5 5.6 6.2 5.8Z"
          fill="#74C69D"
          stroke="#143326"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-8 w-8" aria-hidden="true">
      <path
        d="M11 16h26l-2.4 22.4a3 3 0 0 1-3 2.6H16.4a3 3 0 0 1-3-2.6L11 16Z"
        fill="#F4EFE6"
        stroke="#6F4E37"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <rect
        x="9"
        y="12"
        width="30"
        height="4.5"
        rx="2.2"
        fill="#D8F3DC"
        stroke="#1B4332"
        strokeWidth="2.2"
      />
      <path
        d="M20 12v-2.2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2V12"
        stroke="#1B4332"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M21.5 24.5 24 21l2.5 3.5M28 29l1.2 3.6-3.7.4M19.2 32.8l-1.3-3.5 3.6-.5"
        stroke="#2D6A4F"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * Tarjetas interactivas de las 3R ("Reduce", "Reutiliza", "Recicla") con entrada
 * escalonada mediante IntersectionObserver, ilustraciones y foco visual al interactuar.
 */
export function TipsConceptMap() {
  const [mapRef, isVisible] = useInViewOnce(0.08)
  const [selectedId, setSelectedId] = useState(null)
  const [hoveredId, setHoveredId] = useState(null)

  const focusedId = hoveredId ?? selectedId

  const handleToggleBranch = (id) => {
    setSelectedId((prev) => (prev === id ? null : id))
  }

  return (
    <div
      ref={mapRef}
      role="region"
      aria-label="Acciones de las tres R: Reduce, Reutiliza y Recicla"
      className={`concept-map mx-auto mt-10 max-w-5xl sm:mt-12 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {CONCEPT_BRANCHES.map((branch, index) => {
          const isFocused = focusedId === branch.id
          const isDimmed = focusedId !== null && !isFocused

          return (
            <div
              key={branch.id}
              onMouseEnter={() => setHoveredId(branch.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === branch.id ? null : prev))}
              className={`concept-step flex ${STEP_DELAY_CLASSES[index]}`}
            >
              <button
                type="button"
                onClick={() => handleToggleBranch(branch.id)}
                aria-pressed={selectedId === branch.id}
                className={`flex w-full cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 px-6 py-7 text-center transition-all duration-300 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-4 ${
                  isFocused
                    ? '-translate-y-1.5 border-[#40916C] bg-white opacity-100 shadow-lg motion-reduce:translate-y-0'
                    : isDimmed
                      ? 'border-[#1B4332]/20 bg-[#FAFDF9] opacity-60 shadow-xs md:scale-[0.985] motion-reduce:scale-100'
                      : 'border-[#1B4332]/25 bg-[#FAFDF9] opacity-100 shadow-xs'
                }`}
              >
                <span
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-300 motion-reduce:transition-none ${
                    isFocused
                      ? `scale-110 -rotate-3 shadow-sm motion-reduce:scale-100 motion-reduce:rotate-0 ${branch.badgeActiveClass}`
                      : branch.badgeClass
                  }`}
                >
                  <BranchIllustration id={branch.id} />
                </span>

                <span
                  className={`inline-block rounded-full border-2 px-6 py-1.5 text-lg font-extrabold tracking-tight transition-all duration-300 sm:text-xl ${
                    isFocused
                      ? 'border-[#143326] bg-[#143326] text-white shadow-sm ring-4 ring-[#74C69D]/30'
                      : branch.pillClass
                  }`}
                >
                  {branch.label}
                </span>

                <span className="text-sm leading-relaxed text-[#1E3329] sm:text-[15px]">
                  {branch.description}
                </span>
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}
