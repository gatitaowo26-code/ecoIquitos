import { NAV_LINKS } from '../data/ecoData'

export function Footer({ sparklesEnabled, onToggleSparkles }) {
  return (
    <footer className="bg-[#0F2A1E] py-12 text-[#D8F3DC]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="inline-flex items-center gap-2 text-lg font-extrabold tracking-tight text-white">
              <span aria-hidden="true">🌿</span>
              <span>EcoIquitos</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#B7E4C7]">
              Educación ambiental y acción ciudadana para proteger nuestros bosques, quebradas y aguas:
              río Amazonas, Itaya, Nanay y laguna Moronacocha.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Secciones</h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded text-[#B7E4C7] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#74C69D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">Experiencia ambiental</h3>
            <p className="mt-3 text-sm text-[#B7E4C7]">
              Distritos: Iquitos, Punchana, Belén y San Juan Bautista (Loreto, Perú).
            </p>
            <button
              type="button"
              onClick={onToggleSparkles}
              className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#74C69D]"
            >
              <span aria-hidden="true">{sparklesEnabled ? '✨' : '🌿'}</span>
              <span>
                {sparklesEnabled
                  ? 'Corazones y destellos al clic: activos'
                  : 'Corazones y destellos al clic: desactivados'}
              </span>
            </button>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-[#95D5B2]">
          EcoIquitos · Compromiso comunitario por la Amazonía peruana.
        </div>
      </div>
    </footer>
  )
}

