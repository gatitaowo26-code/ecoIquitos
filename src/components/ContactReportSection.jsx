import { useState } from 'react'
import { DISTRICTS } from '../data/ecoData'

const REPORT_TYPES = [
  'Acumulación de residuos en vía pública',
  'Contaminación en río, quebrada o laguna',
  'Solicitud de punto limpio o recolección',
  'Voluntariado en limpieza de ríos y quebradas',
  'Campaña escolar o universitaria',
  'Alianza con mercado o bodega',
  'Otro reporte ciudadano',
]

export function ContactReportSection({ reportType, onReportTypeChange }) {
  const [nombre, setNombre] = useState('')
  const [contacto, setContacto] = useState('')
  const [distrito, setDistrito] = useState('Iquitos')
  const [descripcion, setDescripcion] = useState('')
  const [submittedReport, setSubmittedReport] = useState(null)

  const activeReportType = REPORT_TYPES.includes(reportType) ? reportType : REPORT_TYPES[0]

  const handleSubmit = (event) => {
    event.preventDefault()

    setSubmittedReport({
      nombre: nombre.trim(),
      contacto: contacto.trim(),
      distrito,
      tipoReporte: activeReportType,
      descripcion: descripcion.trim(),
      fecha: new Date().toLocaleString('es-PE', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    })

    setNombre('')
    setContacto('')
    setDescripcion('')
  }

  return (
    <section id="contacto" className="bg-[#F4EFE6]/80 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <span className="inline-block rounded-full bg-[#1D6A96]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#134E70]">
              Voz vecinal y ambiental
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#143326] sm:text-4xl">
              Contacto y Reporte Ciudadano
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2D4A3E] sm:text-lg">
              ¿Detectaste un punto crítico cerca de la laguna Moronacocha, el río Itaya, el Nanay o tu
              barrio? ¿Quieres sumarte como voluntario? Envíanos tu reporte o consulta aquí.
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-[#1B4332]/15 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#143326]">Canales y orientación rápida</h3>
              <ul className="space-y-2.5 text-sm text-[#2A3F35]">
                <li className="flex items-start gap-2">
                  <span aria-hidden="true">🌿</span>
                  <span>Programa educativo comunitario: <strong>Iquitos Limpio y Vivo</strong></span>
                </li>
                <li className="flex items-start gap-2">
                  <span aria-hidden="true">💧</span>
                  <span>Cobertura: Iquitos, Punchana, Belén y San Juan Bautista</span>
                </li>
                <li className="flex items-start gap-2">
                  <span aria-hidden="true">📍</span>
                  <span>
                    También puedes consultar o editar puntos en{' '}
                    <a href="#donde-reciclar" className="font-semibold text-[#1D6A96] underline hover:text-[#143326]">
                      Dónde Reciclar
                    </a>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#1B4332]/15 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reporte-nombre" className="block text-sm font-semibold text-[#143326]">
                    Nombre completo
                  </label>
                  <input
                    id="reporte-nombre"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. María Ríos Panduro"
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                  />
                </div>

                <div>
                  <label htmlFor="reporte-contacto" className="block text-sm font-semibold text-[#143326]">
                    Correo electrónico o teléfono
                  </label>
                  <input
                    id="reporte-contacto"
                    type="text"
                    required
                    value={contacto}
                    onChange={(e) => setContacto(e.target.value)}
                    placeholder="Ej. nombre@correo.com o 965..."
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="reporte-distrito" className="block text-sm font-semibold text-[#143326]">
                    Distrito
                  </label>
                  <select
                    id="reporte-distrito"
                    value={distrito}
                    onChange={(e) => setDistrito(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                  >
                    {DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="reporte-tipo" className="block text-sm font-semibold text-[#143326]">
                    Tipo de reporte
                  </label>
                  <select
                    id="reporte-tipo"
                    value={activeReportType}
                    onChange={(e) => onReportTypeChange(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                  >
                    {REPORT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="reporte-descripcion" className="block text-sm font-semibold text-[#143326]">
                  Descripción del problema o mensaje
                </label>
                <textarea
                  id="reporte-descripcion"
                  rows="4"
                  required
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  placeholder="Cuéntanos la ubicación exacta, situación observada o cómo te gustaría participar..."
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1D6A96] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#165275] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6A96] focus-visible:ring-offset-2 sm:w-auto"
              >
                <span>Enviar reporte ciudadano</span>
                <span aria-hidden="true">✓</span>
              </button>
            </form>

            {submittedReport && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[#40916C]/40 bg-[#D8F3DC]/70 p-5 text-[#143326]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-base font-extrabold text-[#0F2A1E]">
                      ¡Gracias, {submittedReport.nombre}! Tu reporte fue registrado correctamente.
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#1B4332]">
                      Enviado el {submittedReport.fecha} · Distrito: {submittedReport.distrito}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedReport(null)}
                    aria-label="Cerrar confirmación"
                    className="rounded-lg px-2 py-1 text-xs font-bold text-[#1B4332] hover:bg-white/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C]"
                  >
                    Cerrar
                  </button>
                </div>
                <p className="mt-3 text-sm">
                  <strong>Tipo:</strong> {submittedReport.tipoReporte}
                </p>
                <p className="mt-1 text-sm">
                  <strong>Detalle:</strong> {submittedReport.descripcion}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
