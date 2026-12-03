import { JOIN_ACTIONS } from '../data/ecoData'

export function JoinSection({ onSelectInitiative }) {
  return (
    <section
      id="unete"
      className="border-t border-[#1B4332]/10 bg-gradient-to-b from-[#143326] to-[#1B4332] py-20 text-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#B7E4C7]">
            Participación comunitaria
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Únete por un Iquitos limpio y vivo
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#D8F3DC] sm:text-lg">
            La protección del río Amazonas, el Itaya, el Nanay y la laguna Moronacocha empieza con
            vecinos, estudiantes y comerciantes organizados. Elige cómo quieres participar:
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {JOIN_ACTIONS.map((action) => (
            <article
              key={action.id}
              className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/8 p-6 shadow-md backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:bg-white/12"
            >
              <div>
                <span className="inline-block rounded-full bg-[#74C69D]/20 px-3 py-1 text-xs font-semibold text-[#B7E4C7]">
                  {action.tag}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">{action.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E8F6EF] sm:text-base">
                  {action.description}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href="#contacto"
                  onClick={() => onSelectInitiative(action.reportType)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#74C69D] px-4 py-3 text-sm font-bold text-[#0F2A1E] transition hover:bg-[#95D5B2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#143326]"
                >
                  <span>{action.ctaLabel}</span>
                  <span aria-hidden="true">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

