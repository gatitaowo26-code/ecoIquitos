import { PROBLEM_CARDS } from '../data/ecoData'
import { useCarousel } from '../hooks/useCarousel'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { TypewriterText } from './TypewriterText'

const SECTION_TITLE = 'El problema de los residuos en Iquitos'

const SLIDE_TABS = [
  { num: '01', shortLabel: 'Orgánicos' },
  { num: '02', shortLabel: 'Plásticos' },
  { num: '03', shortLabel: 'Aguas residuales' },
]

export function ProblemSection() {
  const [titleRef, titleVisible] = useInViewOnce(0.25)
  const {
    activeIndex,
    goToSlide,
    goNext,
    goPrev,
    handleKeyDown,
    handleTouchStart,
    handleTouchEnd,
  } = useCarousel(PROBLEM_CARDS.length)

  return (
    <section id="problema" className="bg-white pt-20 pb-8 sm:pt-24 sm:pb-12">
      {/* Cabecera centrada en blanco continuo, con transcripción exclusiva en el título principal */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-block rounded-full border border-[#1B4332]/15 bg-[#D8F3DC] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#143326]">
            Diagnóstico local
          </span>
          <h2
            ref={titleRef}
            className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0F2A1E] sm:text-5xl lg:text-[3.1rem]"
          >
            <TypewriterText
              text={SECTION_TITLE}
              active={titleVisible}
              charsPerTick={1}
              intervalMs={44}
              className="text-center"
            />
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#3B594B] sm:text-lg">
            Nuestra ciudad está rodeada de agua y selva viva. Cuando los residuos se manejan sin separación,
            terminan afectando directamente las quebradas, el suelo amazónico y nuestros cuerpos de agua.
          </p>
        </div>
      </div>

      {/* Carrusel de formato grande sin bordes divisorios bruscos */}
      <div
        role="region"
        aria-roledescription="carrusel"
        aria-label="Principales problemas de residuos en Iquitos"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative w-full overflow-x-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#40916C]"
      >
        <div className="relative">
          <div
            className="flex touch-pan-y items-stretch transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {PROBLEM_CARDS.map((card, index) => {
              const tab = SLIDE_TABS[index]
              const isCurrent = activeIndex === index

              return (
                <article
                  key={card.id}
                  aria-hidden={!isCurrent}
                  className="grid h-auto min-h-[70vh] w-full shrink-0 bg-white lg:min-h-[76vh] lg:grid-cols-2"
                >
                  {/* Mitad visual: fotografía en gran formato con difuminado superior sutil hacia el blanco */}
                  <div className="relative h-[300px] overflow-hidden bg-[#F4EFE6] sm:h-[380px] lg:h-full lg:min-h-full">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white/75 via-white/25 to-transparent"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/65 via-white/15 to-transparent lg:hidden"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-5 top-6 rounded-full bg-[#0F2A1E]/80 px-4 py-1.5 text-xs font-bold tracking-[0.14em] text-white backdrop-blur-sm sm:left-8 sm:top-8"
                    >
                      {tab.num} / 03
                    </span>
                  </div>

                  {/* Mitad editorial: textos estables, fondo blanco limpio y holgura completa */}
                  <div
                    className={`flex flex-col justify-center bg-white px-6 py-10 transition-opacity duration-500 sm:px-12 sm:py-14 lg:px-16 lg:py-16 xl:px-24 ${
                      isCurrent ? 'opacity-100' : 'opacity-60'
                    }`}
                  >
                    <div className="max-w-xl">
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`inline-block rounded-full px-4 py-1.5 text-xs font-bold tracking-[0.04em] ${card.badgeClass}`}
                        >
                          {card.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F2A1E] sm:text-4xl lg:text-[2.6rem]">
                        {card.title}
                      </h3>

                      <p className="mt-5 text-base leading-[1.78] text-[#1E3329] sm:text-[1.125rem] sm:leading-[1.82]">
                        {card.description}
                      </p>

                      <div className="mt-8 rounded-2xl border border-[#1B4332]/12 border-l-4 border-l-[#40916C] bg-[#FAFDF9] p-5 text-[15px] font-medium leading-[1.7] text-[#143326] shadow-xs sm:p-6 sm:text-base">
                        <strong className="mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] text-[#1B4332]">
                          Solución clave
                        </strong>
                        {card.solution}
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Flechas grandes laterales en escritorio */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Diapositiva anterior"
            className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#0F2A1E]/75 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#143326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:flex lg:left-6 lg:h-14 lg:w-14"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Diapositiva siguiente"
            className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#1B4332]/20 bg-white/95 text-[#143326] shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] md:flex lg:right-6 lg:h-14 lg:w-14"
          >
            <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Controles e indicadores debajo de las diapositivas para evitar cualquier recorte o superposición */}
        <div className="flex justify-center bg-white px-4 pt-6 pb-4 sm:pt-8">
          <div className="flex items-center gap-1.5 rounded-2xl border border-[#1B4332]/15 bg-white p-1.5 shadow-md sm:gap-2 sm:p-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Anterior"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#143326] transition hover:bg-[#D8F3DC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] md:hidden"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div role="tablist" aria-label="Seleccionar tipo de residuo" className="flex items-center gap-1 sm:gap-2">
              {SLIDE_TABS.map((tab, index) => {
                const isSelected = activeIndex === index
                return (
                  <button
                    key={tab.num}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => goToSlide(index)}
                    className={`rounded-xl px-3 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] sm:px-4 sm:text-sm ${
                      isSelected
                        ? 'bg-[#143326] text-white shadow-xs'
                        : 'text-[#1B4332] hover:bg-[#D8F3DC]/70'
                    }`}
                  >
                    <span className="mr-1.5 opacity-75">{tab.num}</span>
                    <span>{tab.shortLabel}</span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Siguiente"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-[#143326] transition hover:bg-[#D8F3DC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] md:hidden"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
