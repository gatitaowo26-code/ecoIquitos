import { useEffect, useMemo, useState } from 'react'
import { DISTRICTS, INITIAL_RECYCLE_POINTS } from '../data/ecoData'

const STORAGE_KEY = 'iquitos_limpio_puntos_reciclaje_v1'

const EMPTY_FORM = {
  distrito: 'Iquitos',
  nombre: '',
  horarios: '',
  rutasRecoleccion: '',
  puntosLimpios: '',
  asociacionesRecicladores: '',
  datosMunicipales: '',
}

function loadSavedPoints() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_RECYCLE_POINTS
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : INITIAL_RECYCLE_POINTS
  } catch {
    return INITIAL_RECYCLE_POINTS
  }
}

export function RecyclePointsSection() {
  const [points, setPoints] = useState(loadSavedPoints)
  const [selectedDistrict, setSelectedDistrict] = useState('Todos')
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [editingId, setEditingId] = useState(null)
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(points))
    } catch {
      // Ignora errores de cuota si localStorage está restringido
    }
  }, [points])

  const filteredPoints = useMemo(() => {
    if (selectedDistrict === 'Todos') return points
    return points.filter((pt) => pt.distrito === selectedDistrict)
  }, [points, selectedDistrict])

  const countsByDistrict = useMemo(() => {
    return DISTRICTS.reduce((acc, district) => {
      acc[district] = points.filter((pt) => pt.distrito === district).length
      return acc
    }, {})
  }, [points])

  const handleFieldChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSavePoint = (event) => {
    event.preventDefault()
    const cleanName = formData.nombre.trim() || `Punto en ${formData.distrito}`

    const record = {
      id: editingId || `pt-${Date.now()}`,
      distrito: formData.distrito,
      nombre: cleanName,
      horarios: formData.horarios.trim() || 'Por definir',
      rutasRecoleccion: formData.rutasRecoleccion.trim() || 'Por definir',
      puntosLimpios: formData.puntosLimpios.trim() || 'Por definir',
      asociacionesRecicladores: formData.asociacionesRecicladores.trim() || 'Por definir',
      datosMunicipales: formData.datosMunicipales.trim() || 'Por definir',
    }

    if (editingId) {
      setPoints((prev) => prev.map((item) => (item.id === editingId ? record : item)))
      setFeedback(`Cambios guardados para "${record.nombre}" en ${record.distrito}.`)
    } else {
      setPoints((prev) => [record, ...prev])
      setFeedback(`Se registró "${record.nombre}" en ${record.distrito} y se guardó en tu navegador.`)
    }

    setFormData(EMPTY_FORM)
    setEditingId(null)
  }

  const handleEditPoint = (point) => {
    setEditingId(point.id)
    setFormData({
      distrito: point.distrito,
      nombre: point.nombre,
      horarios: point.horarios,
      rutasRecoleccion: point.rutasRecoleccion,
      puntosLimpios: point.puntosLimpios,
      asociacionesRecicladores: point.asociacionesRecicladores,
      datosMunicipales: point.datosMunicipales,
    })
    setFeedback(`Editando "${point.nombre}". Actualiza los campos y presiona Guardar.`)
  }

  const handleDeletePoint = (id, nombre) => {
    setPoints((prev) => prev.filter((item) => item.id !== id))
    if (editingId === id) {
      setEditingId(null)
      setFormData(EMPTY_FORM)
    }
    setFeedback(`Se eliminó "${nombre}" de la lista guardada.`)
  }

  const handleClearAll = () => {
    setPoints([])
    setEditingId(null)
    setFormData(EMPTY_FORM)
    setFeedback('Se borraron todos los puntos guardados en este navegador.')
  }

  const handleResetDefaults = () => {
    setPoints(INITIAL_RECYCLE_POINTS)
    setEditingId(null)
    setFormData(EMPTY_FORM)
    setSelectedDistrict('Todos')
    setFeedback('Se restauraron los puntos base de los 4 distritos.')
  }

  return (
    <section id="donde-reciclar" className="bg-[#FAFDF9] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <span className="inline-block rounded-full bg-[#D8F3DC] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1B4332]">
              Directorio ciudadano editable
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#143326] sm:text-4xl">
              Dónde reciclar en Iquitos
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#2D4A3E] sm:text-lg">
              Registra, edita y consulta horarios, rutas de recolección, puntos limpios, asociaciones de
              recicladores y datos municipales en{' '}
              <strong className="font-semibold text-[#143326]">
                Iquitos, Punchana, Belén y San Juan Bautista
              </strong>
              . Tus cambios se conservan automáticamente en el navegador.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleResetDefaults}
              className="rounded-xl border border-[#1B4332]/20 bg-white px-4 py-2 text-xs font-semibold text-[#1B4332] shadow-sm transition hover:bg-[#D8F3DC]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C]"
            >
              Restaurar ejemplos
            </button>
            <button
              type="button"
              onClick={handleClearAll}
              className="rounded-xl border border-[#6F4E37]/25 bg-[#F4EFE6] px-4 py-2 text-xs font-semibold text-[#5C3D2E] shadow-sm transition hover:bg-[#E6DCC8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4E37]"
            >
              Borrar todos los datos
            </button>
          </div>
        </div>

        {/* Espacio preparado para integrar un mapa interactivo */}
        <div
          id="mapa-interactivo-reciclaje"
          data-map-container="true"
          className="mt-10 overflow-hidden rounded-2xl border border-[#1D6A96]/25 bg-gradient-to-br from-[#E0F2F7] via-[#FAFDF9] to-[#D8F3DC]/65 p-6 shadow-sm"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1D6A96] px-3 py-1 text-xs font-semibold text-white">
                <span aria-hidden="true">🗺️</span>
                Espacio para Mapa Interactivo
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#143326]">
                Mapa de puntos de reciclaje y cuencas amazónicas
              </h3>
              <p className="mt-1 text-sm text-[#2A3F35]">
                Contenedor preparado para integrar un mapa interactivo (Leaflet, Mapbox o Google Maps) con las
                rutas alrededor del río Amazonas, Itaya, Nanay y la laguna Moronacocha. Haz clic en un distrito
                para filtrar sus puntos:
              </p>
            </div>
            <div className="rounded-xl border border-[#1D6A96]/20 bg-white/90 px-4 py-2.5 text-xs font-semibold text-[#134E70] shadow-xs">
              Total guardados: <span className="text-base font-extrabold">{points.length}</span>
            </div>
          </div>

          <div
            role="region"
            aria-label="Vista esquemática interactiva de distritos de Iquitos para el mapa de reciclaje"
            className="relative mt-5 grid gap-3 rounded-2xl border border-dashed border-[#1D6A96]/40 bg-white/75 p-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {DISTRICTS.map((district) => {
              const isActive = selectedDistrict === district
              return (
                <button
                  key={district}
                  type="button"
                  onClick={() => setSelectedDistrict(isActive ? 'Todos' : district)}
                  className={`flex flex-col items-start rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6A96] ${
                    isActive
                      ? 'border-[#1D6A96] bg-[#E0F2F7] shadow-sm'
                      : 'border-[#1B4332]/15 bg-white hover:border-[#40916C] hover:bg-[#FAFDF9]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-sm font-bold text-[#143326]">{district}</span>
                    <span className="rounded-full bg-[#1B4332]/10 px-2.5 py-0.5 text-xs font-bold text-[#1B4332]">
                      {countsByDistrict[district] ?? 0} puntos
                    </span>
                  </div>
                  <span className="mt-2 text-xs text-[#2D4A3E]">
                    {isActive ? 'Mostrando este distrito (clic para ver todos)' : 'Clic para filtrar en el directorio'}
                  </span>
                </button>
              )
            })}
          </div>
          <p className="mt-3 text-xs font-medium text-[#1D6A96]">
            Cuerpos de agua de referencia en el mapa: Río Nanay (norte), Río Amazonas (este), Río Itaya (sur-este) y Laguna Moronacocha (oeste).
          </p>
        </div>

        {/* Formulario editable + Listado persistente en localStorage */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSavePoint}
            className="rounded-2xl border border-[#1B4332]/15 bg-white p-6 shadow-sm lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-[#143326]">
                {editingId ? 'Editar punto de reciclaje' : 'Registrar punto de reciclaje'}
              </h3>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null)
                    setFormData(EMPTY_FORM)
                    setFeedback('Edición cancelada.')
                  }}
                  className="text-xs font-semibold text-[#6F4E37] underline hover:text-[#143326] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C]"
                >
                  Cancelar edición
                </button>
              )}
            </div>

            <div className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="punto-distrito" className="block text-sm font-semibold text-[#143326]">
                    Distrito
                  </label>
                  <select
                    id="punto-distrito"
                    name="distrito"
                    value={formData.distrito}
                    onChange={handleFieldChange}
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
                  <label htmlFor="punto-nombre" className="block text-sm font-semibold text-[#143326]">
                    Nombre o referencia
                  </label>
                  <input
                    id="punto-nombre"
                    name="nombre"
                    type="text"
                    required
                    value={formData.nombre}
                    onChange={handleFieldChange}
                    placeholder="Ej. Parque Zonal o Calle..."
                    className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="punto-horarios" className="block text-sm font-semibold text-[#143326]">
                  Horarios
                </label>
                <input
                  id="punto-horarios"
                  name="horarios"
                  type="text"
                  required
                  value={formData.horarios}
                  onChange={handleFieldChange}
                  placeholder="Ej. Lunes a sábado · 8:00 a. m. - 2:00 p. m."
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                />
              </div>

              <div>
                <label htmlFor="punto-rutas" className="block text-sm font-semibold text-[#143326]">
                  Rutas de recolección
                </label>
                <input
                  id="punto-rutas"
                  name="rutasRecoleccion"
                  type="text"
                  required
                  value={formData.rutasRecoleccion}
                  onChange={handleFieldChange}
                  placeholder="Ej. Av. La Marina y calles transversales"
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                />
              </div>

              <div>
                <label htmlFor="punto-limpios" className="block text-sm font-semibold text-[#143326]">
                  Puntos limpios
                </label>
                <input
                  id="punto-limpios"
                  name="puntosLimpios"
                  type="text"
                  required
                  value={formData.puntosLimpios}
                  onChange={handleFieldChange}
                  placeholder="Ej. Contenedores de plástico, vidrio y cartón"
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                />
              </div>

              <div>
                <label htmlFor="punto-asociaciones" className="block text-sm font-semibold text-[#143326]">
                  Asociaciones de recicladores
                </label>
                <input
                  id="punto-asociaciones"
                  name="asociacionesRecicladores"
                  type="text"
                  value={formData.asociacionesRecicladores}
                  onChange={handleFieldChange}
                  placeholder="Ej. Asociación EcoSelva / Recicladores locales"
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                />
              </div>

              <div>
                <label htmlFor="punto-municipales" className="block text-sm font-semibold text-[#143326]">
                  Datos municipales
                </label>
                <input
                  id="punto-municipales"
                  name="datosMunicipales"
                  type="text"
                  value={formData.datosMunicipales}
                  onChange={handleFieldChange}
                  placeholder="Ej. Gerencia Ambiental / Teléfono municipal"
                  className="mt-1.5 w-full rounded-xl border border-[#1B4332]/20 bg-[#FAFDF9] px-3.5 py-2.5 text-sm text-[#143326] placeholder:text-[#6B7F75] transition focus:border-[#40916C] focus:outline-none focus:ring-2 focus:ring-[#40916C]/35"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full rounded-xl bg-[#1B4332] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#2D6A4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] focus-visible:ring-offset-2"
            >
              {editingId ? 'Guardar cambios en localStorage' : 'Guardar punto en localStorage'}
            </button>

            {feedback && (
              <p
                role="status"
                aria-live="polite"
                className="mt-4 rounded-xl border border-[#40916C]/30 bg-[#D8F3DC]/65 px-3.5 py-2.5 text-xs font-medium text-[#143326]"
              >
                {feedback}
              </p>
            )}
          </form>

          {/* Lista de puntos guardados */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por distrito">
                {['Todos', ...DISTRICTS].map((dist) => (
                  <button
                    key={dist}
                    type="button"
                    onClick={() => setSelectedDistrict(dist)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C] ${
                      selectedDistrict === dist
                        ? 'bg-[#143326] text-white shadow-xs'
                        : 'border border-[#1B4332]/15 bg-white text-[#1B4332] hover:bg-[#D8F3DC]/50'
                    }`}
                  >
                    {dist}
                  </button>
                ))}
              </div>
              <span className="text-xs font-medium text-[#2D4A3E]">
                Mostrando {filteredPoints.length} {filteredPoints.length === 1 ? 'registro' : 'registros'}
              </span>
            </div>

            {filteredPoints.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-[#1B4332]/25 bg-white p-8 text-center">
                <p className="text-base font-semibold text-[#143326]">
                  No hay puntos registrados en esta vista.
                </p>
                <p className="mt-1 text-sm text-[#2D4A3E]">
                  Usa el formulario para agregar un nuevo punto o presiona &ldquo;Restaurar ejemplos&rdquo;.
                </p>
              </div>
            ) : (
              <div className="mt-5 grid gap-4">
                {filteredPoints.map((point) => (
                  <article
                    key={point.id}
                    className="rounded-2xl border border-[#1B4332]/15 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="inline-block rounded-full bg-[#1D6A96]/12 px-3 py-0.5 text-xs font-bold text-[#134E70]">
                          {point.distrito}
                        </span>
                        <h4 className="mt-1.5 text-lg font-bold text-[#143326]">{point.nombre}</h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleEditPoint(point)}
                          className="rounded-lg border border-[#1B4332]/20 bg-[#FAFDF9] px-3 py-1.5 text-xs font-semibold text-[#1B4332] transition hover:bg-[#D8F3DC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#40916C]"
                        >
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeletePoint(point.id, point.nombre)}
                          className="rounded-lg border border-[#6F4E37]/25 bg-[#F4EFE6] px-3 py-1.5 text-xs font-semibold text-[#5C3D2E] transition hover:bg-[#E6DCC8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6F4E37]"
                        >
                          Borrar
                        </button>
                      </div>
                    </div>

                    <dl className="mt-4 grid gap-2.5 text-xs text-[#2A3F35] sm:grid-cols-2 sm:text-sm">
                      <div className="rounded-xl bg-[#FAFDF9] p-2.5">
                        <dt className="font-semibold text-[#143326]">Horarios</dt>
                        <dd className="mt-0.5">{point.horarios}</dd>
                      </div>
                      <div className="rounded-xl bg-[#FAFDF9] p-2.5">
                        <dt className="font-semibold text-[#143326]">Rutas de recolección</dt>
                        <dd className="mt-0.5">{point.rutasRecoleccion}</dd>
                      </div>
                      <div className="rounded-xl bg-[#FAFDF9] p-2.5">
                        <dt className="font-semibold text-[#143326]">Puntos limpios</dt>
                        <dd className="mt-0.5">{point.puntosLimpios}</dd>
                      </div>
                      <div className="rounded-xl bg-[#FAFDF9] p-2.5">
                        <dt className="font-semibold text-[#143326]">Asociación de recicladores</dt>
                        <dd className="mt-0.5">{point.asociacionesRecicladores}</dd>
                      </div>
                      <div className="rounded-xl bg-[#F4EFE6]/70 p-2.5 sm:col-span-2">
                        <dt className="font-semibold text-[#5C3D2E]">Datos municipales</dt>
                        <dd className="mt-0.5 text-[#3F2E21]">{point.datosMunicipales}</dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

