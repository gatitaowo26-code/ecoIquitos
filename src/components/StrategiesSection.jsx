import { RECYCLING_BINS, THREE_RS } from '../data/ecoData'
import { useInViewOnce } from '../hooks/useInViewOnce'
import { SplitCarousel } from './SplitCarousel'
import { TipsConceptMap } from './TipsConceptMap'
import { TypewriterText } from './TypewriterText'

const SECTION_TITLE = 'Estrategias para un Iquitos más limpio'

const THREE_RS_TABS = [
  { num: '01', shortLabel: 'Reducir' },
  { num: '02', shortLabel: 'Reutilizar' },
  { num: '03', shortLabel: 'Reciclar' },
]

const BIN_TABS = [
  { num: '01', shortLabel: 'Orgánicos' },
  { num: '02', shortLabel: 'Plásticos' },
  { num: '03', shortLabel: 'Papel y cartón' },
  { num: '04', shortLabel: 'Vidrio' },
  { num: '05', shortLabel: 'Metales' },
]

export function StrategiesSection() {
  const [titleRef, titleVisible] = useInViewOnce(0.25)

  return (
    <section id="estrategias" className="bg-white pt-20 pb-0 sm:pt-24">
      {/* Cabecera unificada sobre fondo blanco sin línea divisoria */}
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#1D6A96]/12 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#1D6A96]">
            Acción diaria en casa
          </span>
          <h2
            ref={titleRef}
            className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[#0F2A1E] sm:text-5xl"
          >
            <TypewriterText
              text={SECTION_TITLE}
              active={titleVisible}
              charsPerTick={1}
              intervalMs={44}
              className="text-center"
            />
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#2D4A3E] sm:text-lg">
            Aplicar las tres R, separar correctamente en casa y adoptar hábitos sencillos en mercados y cocinas
            marca una gran diferencia para el Amazonas, Itaya, Nanay y Moronacocha.
          </p>
        </div>
      </div>

      {/* Carrusel 1: Las tres R */}
      <SplitCarousel
        items={THREE_RS}
        tabs={THREE_RS_TABS}
        ariaLabel="Las reglas de las tres R: Reducir, Reutilizar y Reciclar"
        tabListLabel="Seleccionar regla de las tres R"
        prevLabel="Estrategia anterior"
        nextLabel="Siguiente estrategia"
        getKey={(rule) => rule.key}
        renderContent={(rule, index) => (
          <>
            <div
              className={`inline-flex items-center gap-2 rounded-xl bg-gradient-to-r ${rule.color} px-4 py-2 text-xs font-extrabold uppercase tracking-[0.12em] text-white shadow-xs`}
            >
              <span>Paso {index + 1}</span>
            </div>

            <h4 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F2A1E] sm:text-4xl lg:text-[2.6rem]">
              {rule.title}
            </h4>

            <p className="mt-2 text-lg font-semibold text-[#2D4A3E] sm:text-xl">
              {rule.subtitle}
            </p>

            <p className="mt-4 text-base leading-[1.78] text-[#1E3329] sm:text-[1.125rem] sm:leading-[1.82]">
              {rule.description}
            </p>

            <p
              className={`mt-6 rounded-2xl border p-5 text-[15px] font-medium leading-[1.7] shadow-xs sm:p-6 sm:text-base ${rule.practiceBoxClass}`}
            >
              <strong className={`mb-1.5 block text-xs font-extrabold uppercase tracking-[0.12em] ${rule.practiceLabelClass}`}>
                En la práctica
              </strong>
              {rule.example}
            </p>
          </>
        )}
      />

      {/* Cabecera unificada de los 5 contenedores */}
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 sm:pt-20 sm:pb-12 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h3 className="text-3xl font-extrabold leading-tight tracking-tight text-[#0F2A1E] sm:text-5xl">
            Separación doméstica en cinco contenedores
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-[#2D4A3E] sm:text-lg">
            Identifica cada tacho o bolsa por color para mantener los materiales limpios y listos para reciclar.
          </p>
        </div>
      </div>

      {/* Carrusel 2: Cinco contenedores de separación doméstica */}
      <SplitCarousel
        items={RECYCLING_BINS}
        tabs={BIN_TABS}
        ariaLabel="Sistema de separación doméstica en cinco contenedores"
        tabListLabel="Seleccionar contenedor por color"
        prevLabel="Contenedor anterior"
        nextLabel="Siguiente contenedor"
        getKey={(bin) => bin.colorName}
        renderContent={(bin) => (
          <>
            <div className="flex items-center gap-3.5">
              <span
                aria-hidden="true"
                className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-base font-bold shadow-sm ${bin.swatchClass}`}
              >
                ♻
              </span>
              <span className={`inline-block rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] ${bin.pillClass}`}>
                Contenedor {bin.colorName}
              </span>
            </div>

            <h4 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0F2A1E] sm:text-4xl lg:text-[2.6rem]">
              {bin.material}
            </h4>

            <ul className="mt-5 space-y-3 text-base leading-[1.7] text-[#1E3329] sm:text-[1.1rem]">
              {bin.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#40916C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p
              className={`mt-7 rounded-2xl border p-5 text-[15px] font-medium leading-[1.68] text-[#3F2E21] shadow-xs sm:p-6 sm:text-base ${bin.ringClass}`}
            >
              <strong className="mb-1 block text-xs font-extrabold uppercase tracking-[0.12em] text-[#5C3D2E]">
                Qué evitar
              </strong>
              {bin.avoid}
            </p>
          </>
        )}
      />

      {/* Consejos prácticos para nuestra comunidad sobre fondo blanco limpio */}
      <div className="bg-white pt-14 pb-20 sm:pt-18 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="mx-auto max-w-3xl text-center text-3xl font-extrabold leading-tight tracking-tight text-[#0F2A1E] sm:text-5xl">
            Consejos prácticos para nuestra comunidad
          </h3>

          <TipsConceptMap />
        </div>
      </div>
    </section>
  )
}
