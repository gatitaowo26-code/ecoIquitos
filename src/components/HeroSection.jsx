import heroImage from '../assets/amazon-iquitos-hero.jpg'

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[88vh] items-center overflow-hidden pt-20 text-white"
    >
      <img
        src={heroImage}
        alt="Vista amazónica del río Amazonas y selva tropical cerca de Iquitos al amanecer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-[#0F2A1E]/90 via-[#143326]/78 to-[#1D6A96]/72"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#D8F3DC] backdrop-blur-sm sm:text-sm">
            <span aria-hidden="true">🌎</span>
            Iquitos, Loreto · Perú
          </p>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Iquitos Limpio y Vivo: cuidemos nuestra selva y nuestros ríos
          </h1>

          <p className="mt-5 text-base leading-relaxed text-[#E8F6EF] sm:text-xl">
            Cada residuo que separamos y reciclamos hoy protege el agua y la vida del{' '}
            <strong className="font-semibold text-white">río Amazonas</strong>, el{' '}
            <strong className="font-semibold text-white">Itaya</strong>, el{' '}
            <strong className="font-semibold text-white">Nanay</strong> y la{' '}
            <strong className="font-semibold text-white">laguna Moronacocha</strong>.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#estrategias"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#40916C] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-[#52B788] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D8F3DC] focus-visible:ring-offset-2 focus-visible:ring-offset-[#143326]"
            >
              <span>Ver Estrategias de Reciclaje</span>
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="#donde-reciclar"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/15 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#143326]"
            >
              <span aria-hidden="true">📍</span>
              <span>Explorar Puntos de Reciclaje</span>
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-4 border-t border-white/20 pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#B7E4C7]">Ecosistemas clave</dt>
              <dd className="mt-1 text-sm font-semibold text-white">Amazonas, Itaya y Nanay</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#B7E4C7]">Humedal urbano</dt>
              <dd className="mt-1 text-sm font-semibold text-white">Laguna Moronacocha</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#B7E4C7]">Distritos unidos</dt>
              <dd className="mt-1 text-sm font-semibold text-white">4 distritos de Iquitos</dd>
            </div>
            <div>
              <dt className="text-xs font-medium uppercase tracking-wide text-[#B7E4C7]">Acción en casa</dt>
              <dd className="mt-1 text-sm font-semibold text-white">3R y 5 contenedores</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}

