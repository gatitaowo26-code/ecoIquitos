import { useCarousel } from '../hooks/useCarousel'

/**
 * Carrusel de ancho completo en formato 50/50 sobre fondo blanco unificado.
 */
export function SplitCarousel({
  items,
  tabs,
  ariaLabel,
  tabListLabel,
  prevLabel,
  nextLabel,
  getKey,
  renderContent,
}) {
  const {
    activeIndex,
    goToSlide,
    goNext,
    goPrev,
    handleKeyDown,
    handleTouchStart,
    handleTouchEnd,
  } = useCarousel(items.length)

  const totalLabel = String(items.length).padStart(2, '0')

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label={ariaLabel}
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
          {items.map((item, index) => {
            const tab = tabs[index]
            const isCurrent = activeIndex === index

            return (
              <article
                key={getKey(item)}
                aria-hidden={!isCurrent}
                className="grid h-auto min-h-[70vh] w-full shrink-0 bg-white lg:min-h-[76vh] lg:grid-cols-2"
              >
                {/* Mitad visual: fotografía representativa contenida */}
                <div className="relative h-[300px] overflow-hidden bg-[#F4EFE6] sm:h-[380px] lg:h-full lg:min-h-full">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    className={`h-full w-full object-cover object-center lg:absolute lg:inset-0 ${item.imageClassName ?? ''}`}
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
                    {tab.num} / {totalLabel}
                  </span>
                </div>

                {/* Mitad editorial: textos estables sobre fondo blanco */}
                <div
                  className={`flex flex-col justify-center bg-white px-6 py-10 transition-opacity duration-500 sm:px-12 sm:py-12 lg:px-16 lg:py-14 xl:px-24 ${
                    isCurrent ? 'opacity-100' : 'opacity-60'
                  }`}
                >
                  <div className="max-w-xl">{renderContent(item, index)}</div>
                </div>
              </article>
            )
          })}
        </div>

        {/* Flechas grandes laterales en escritorio */}
        <button
          type="button"
          onClick={goPrev}
          aria-label={prevLabel}
          className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/35 bg-[#0F2A1E]/75 text-white shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-[#143326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:flex lg:left-6 lg:h-14 lg:w-14"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label={nextLabel}
          className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#1B4332]/20 bg-white/95 text-[#143326] shadow-lg backdrop-blur-md transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] md:flex lg:right-6 lg:h-14 lg:w-14"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Controles e indicadores debajo de las diapositivas */}
      <div className="flex justify-center bg-white px-4 pt-6 pb-4 sm:pt-8">
        <div className="flex max-w-full items-center gap-1.5 rounded-2xl border border-[#1B4332]/15 bg-white p-1.5 shadow-md sm:gap-2 sm:p-2">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Anterior"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#143326] transition hover:bg-[#D8F3DC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] md:hidden"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            role="tablist"
            aria-label={tabListLabel}
            className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5"
          >
            {tabs.map((tab, index) => {
              const isSelected = activeIndex === index
              return (
                <button
                  key={tab.num}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => goToSlide(index)}
                  className={`rounded-xl px-2.5 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] sm:px-3.5 sm:text-sm ${
                    isSelected
                      ? 'bg-[#143326] text-white shadow-xs'
                      : 'text-[#1B4332] hover:bg-[#D8F3DC]/70'
                  }`}
                >
                  <span className="mr-1 opacity-75">{tab.num}</span>
                  <span>{tab.shortLabel}</span>
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Siguiente"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[#143326] transition hover:bg-[#D8F3DC]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] md:hidden"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

