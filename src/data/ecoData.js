export const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#problema', label: 'El Problema' },
  { href: '#estrategias', label: 'Estrategias' },
  { href: '#donde-reciclar', label: 'Dónde Reciclar' },
  { href: '#unete', label: 'Únete' },
  { href: '#contacto', label: 'Contacto' },
]

export const DISTRICTS = ['Iquitos', 'Punchana', 'Belén', 'San Juan Bautista']

// Rutas de fotografías reales para las tarjetas de "El Problema".
// Coloca tus fotos dentro de: EcoIquitos/public/images/
// Nombres exactos esperados:
// - EcoIquitos/public/images/residuos-organicos.jpg
// - EcoIquitos/public/images/plasticos-residuos.jpg
// - EcoIquitos/public/images/aguas-residuales.jpg
export const PROBLEM_IMAGES = {
  // Imagen descargada desde https://www.voltachile.cl/residuos-organicos/
  // Para cambiarla manualmente, reemplaza el archivo: EcoIquitos/public/images/residuos-organicos.jpg
  organicos: '/images/residuos-organicos.jpg', // Restos orgánicos / mercados de Iquitos
  plasticos: '/images/plasticos-residuos.jpg', // Botellas, bolsas, tecnopor y cueros
  liquidos: '/images/aguas-residuales.jpg', // Agua, ríos, quebradas y aceites
}

export const PROBLEM_CARDS = [
  {
    id: 'organicos',
    title: 'Residuos orgánicos',
    badge: 'Mayor volumen diario',
    image: PROBLEM_IMAGES.organicos,
    imageAlt: 'Restos de frutas, cáscaras y desechos orgánicos provenientes de mercados y hogares en Iquitos',
    description:
      'Restos de frutas amazónicas, verduras, alimentos y desechos de mercados como Belén o Modelo. Cuando se mezclan con basura común generan malos olores, atraen plagas y producen lixiviados que contaminan el suelo.',
    solution:
      'Separa cáscaras y restos vegetales en casa o puestos de mercado para producir compost y abono natural para biohuertos amazónicos, reduciendo más de la mitad de los desechos diarios.',
    accent: 'border-[#6F4E37]/25 bg-[#F4EFE6]',
    badgeClass: 'bg-[#6F4E37]/12 text-[#5C3D2E]',
  },
  {
    id: 'plasticos',
    title: 'Plásticos, bolsas y cueros',
    badge: 'Alta persistencia',
    image: PROBLEM_IMAGES.plasticos,
    imageAlt: 'Botellas plásticas, bolsas descartables y envases de tecnopor acumulados en zona urbana amazónica',
    description:
      'Botellas descartables, empaques, bolsas de un solo uso, tecnopor y restos de cuero o calzado. Con las lluvias intensas de Iquitos, son arrastrados a caños naturales, quebradas y orillas del Itaya y Nanay.',
    solution:
      'Lleva bolsas de tela o canastas a los mercados, enjuaga y aplasta tus botellas PET y entrega los materiales limpios y secos en puntos limpios o a las asociaciones de recicladores.',
    accent: 'border-[#1D6A96]/25 bg-[#E0F2F7]/65',
    badgeClass: 'bg-[#1D6A96]/12 text-[#165275]',
  },
  {
    id: 'liquidos',
    title: 'Residuos líquidos o aguas residuales',
    badge: 'Riesgo hídrico directo',
    image: PROBLEM_IMAGES.liquidos,
    imageAlt: 'Aguas residuales, aceites y descargas líquidas contaminando la orilla de un río amazónico',
    description:
      'Aceites de cocina usados, aguas servidas domésticas, detergentes y vertimientos sin tratamiento que desembocan directamente en la laguna Moronacocha, el río Itaya, el Nanay y el Amazonas.',
    solution:
      'Nunca arrojes aceite de cocina ni químicos al lavadero o quebradas; guarda el aceite frío en botellas cerradas para acopio y utiliza productos biodegradables para cuidar nuestros ríos.',
    accent: 'border-[#1B4332]/20 bg-[#D8F3DC]/45',
    badgeClass: 'bg-[#1B4332]/12 text-[#143326]',
  },
]

// Rutas de fotografías reales para "1. Las reglas de las tres R".
// Coloca tus fotos dentro de: EcoIquitos/public/images/
// Nombres exactos esperados:
// - EcoIquitos/public/images/reducir-iquitos.jpg
// - EcoIquitos/public/images/reutilizar-iquitos.jpg
// - EcoIquitos/public/images/reciclar-iquitos.jpg
export const THREE_RS_IMAGES = {
  reducir: '/images/reducir-iquitos.jpg', // Compra a granel, bolsa de tela o menos empaques
  reutilizar: '/images/reutilizar-iquitos.jpg', // Frascos, envases o macetas reutilizadas
  reciclar: '/images/reciclar-iquitos.jpg', // Botellas PET, latas o residuos limpios y separados
}

export const THREE_RS = [
  {
    key: 'reducir',
    title: 'Reducir',
    subtitle: 'Menos residuos desde el origen',
    image: THREE_RS_IMAGES.reducir,
    imageAlt: 'Bolsas de tela reutilizables y canastas con compras sin empaques descartables en un mercado amazónico',
    description:
      'Elige productos con menos empaques, rechaza bolsas y sorbetes descartables y compra solo lo necesario para evitar desperdicios en casa.',
    example: 'Usa tu propia canasta o bolsa de tela al visitar mercados y bodegas.',
    color: 'from-[#1B4332] to-[#2D6A4F]',
    practiceBoxClass: 'border-[#1B4332]/15 bg-[#D8F3DC]/45 text-[#143326]',
    practiceLabelClass: 'text-[#1B4332]',
  },
  {
    key: 'reutilizar',
    title: 'Reutilizar',
    subtitle: 'Alarga la vida útil de cada objeto',
    image: THREE_RS_IMAGES.reutilizar,
    imageAlt: 'Frascos de vidrio y envases plásticos reutilizados como macetas y organizadores en el hogar',
    description:
      'Antes de desechar frascos, envases, ropa o cartones, dales un segundo uso en el hogar, el jardín o proyectos escolares.',
    example: 'Convierte botellas limpias en macetas para biohuertos o envases de vidrio en alacena.',
    color: 'from-[#1D6A96] to-[#2A8BBF]',
    practiceBoxClass: 'border-[#1D6A96]/18 bg-[#E0F2F7]/75 text-[#134E70]',
    practiceLabelClass: 'text-[#1D6A96]',
  },
  {
    key: 'reciclar',
    title: 'Reciclar',
    subtitle: 'Separa limpio y seco para transformar',
    image: THREE_RS_IMAGES.reciclar,
    imageAlt: 'Botellas PET limpias y aplastadas, latas y cartón separados correctamente para reciclar',
    description:
      'Clasifica tus residuos aprovechables para que las asociaciones de recicladores de Iquitos los recuperen y reingresen a la economía circular.',
    example: 'Enjuaga y aplasta botellas PET y latas antes de entregarlas al punto limpio.',
    color: 'from-[#6F4E37] to-[#8C6239]',
    practiceBoxClass: 'border-[#6F4E37]/20 bg-[#F4EFE6] text-[#4A3222]',
    practiceLabelClass: 'text-[#6F4E37]',
  },
]

// Rutas de fotografías reales para "Separación doméstica en cinco contenedores".
// Ubicadas en EcoIquitos/public/images/
export const RECYCLING_BIN_IMAGES = {
  // Imagen guardada en la raíz del proyecto (EcoIquitos/organicos-contenedor-marron.jpg) y servida desde public/
  organicos: './organicos-contenedor-marron.jpg',
  // Imagen descargada desde https://www.polystarco.com/es/blog-detail/discover-the-benefits-of-plastic-recycling-on-our-lives/
  // Para cambiarla manualmente, reemplaza el archivo: EcoIquitos/public/images/plasticos-contenedor-blanco.webp
  plasticos: '/images/plasticos-contenedor-blanco.webp',
  // Imagen guardada en la raíz del proyecto (EcoIquitos/papel-carton-contenedor-azul.jpg) y servida desde public/
  papel: './papel-carton-contenedor-azul.jpg',
  // Imagen guardada en la raíz del proyecto (EcoIquitos/vidrio-contenedor-verde.jpg) y servida desde public/
  vidrio: './vidrio-contenedor-verde.jpg',
  // Imagen guardada en la raíz del proyecto (EcoIquitos/metales-contenedor-amarillo.jpg) y servida desde public/
  metales: './metales-contenedor-amarillo.jpg',
}

// Encuadre cercano uniforme para las 4 fotos panorámicas (1024px), igualando el primer plano del slide 02 / 05 (1300x445).
const BIN_CLOSEUP_CLASS = 'scale-[1.45] origin-[center_54%]'

export const RECYCLING_BINS = [
  {
    colorName: 'Marrón',
    material: 'Orgánicos',
    image: RECYCLING_BIN_IMAGES.organicos,
    imageAlt: 'Contenedor marrón con el símbolo de reciclaje lleno de restos orgánicos de frutas, verduras y hojas',
    imageClassName: BIN_CLOSEUP_CLASS,
    items: ['Cáscaras de frutas y verduras', 'Restos de café y hojas secas', 'Residuos de poda y jardín'],
    avoid: 'No mezclar con pañales, aceites ni plásticos.',
    swatchClass: 'bg-[#6F4E37] text-white',
    ringClass: 'border-[#6F4E37]/30 bg-[#F4EFE6]/85',
    pillClass: 'bg-[#6F4E37]/12 text-[#5C3D2E]',
  },
  {
    colorName: 'Blanco',
    material: 'Plásticos',
    image: RECYCLING_BIN_IMAGES.plasticos,
    imageAlt: 'Botellas plásticas PET limpias y separadas para el contenedor blanco',
    items: ['Botellas de agua y gaseosa (PET)', 'Envases de yogurt y champú limpios', 'Bolsas gruesas limpias y secas'],
    avoid: 'No colocar envases con restos de comida o grasa.',
    swatchClass: 'bg-white text-[#143326] border border-[#CBD5E1]',
    ringClass: 'border-[#94A3B8]/45 bg-[#F8FAFC]',
    pillClass: 'bg-[#E2E8F0] text-[#1E293B]',
  },
  {
    colorName: 'Azul',
    material: 'Papel y cartón',
    image: RECYCLING_BIN_IMAGES.papel,
    imageAlt: 'Contenedor azul con el símbolo de reciclaje lleno de cajas de cartón dobladas y papel',
    imageClassName: BIN_CLOSEUP_CLASS,
    items: ['Cajas de cartón dobladas', 'Cuadernos, hojas y periódicos', 'Folletos y empaques de cartulina'],
    avoid: 'No incluir papel higiénico ni cartón mojado o grasoso.',
    swatchClass: 'bg-[#1D6A96] text-white',
    ringClass: 'border-[#1D6A96]/30 bg-[#E0F2F7]/60',
    pillClass: 'bg-[#1D6A96]/15 text-[#134E70]',
  },
  {
    colorName: 'Verde',
    material: 'Vidrio',
    image: RECYCLING_BIN_IMAGES.vidrio,
    imageAlt: 'Contenedor verde con el símbolo de reciclaje lleno de botellas y frascos de vidrio limpios',
    imageClassName: BIN_CLOSEUP_CLASS,
    items: ['Botellas de bebidas sin tapa', 'Frascos de conservas y mermeladas', 'Envases de vidrio enteros y lavados'],
    avoid: 'Evita vidrios rotos sueltos, espejos o focos.',
    swatchClass: 'bg-[#2D6A4F] text-white',
    ringClass: 'border-[#40916C]/35 bg-[#D8F3DC]/55',
    pillClass: 'bg-[#2D6A4F]/15 text-[#1B4332]',
  },
  {
    colorName: 'Amarillo',
    material: 'Metales',
    image: RECYCLING_BIN_IMAGES.metales,
    imageAlt: 'Contenedor amarillo con el símbolo de reciclaje lleno de latas metálicas y de conservas',
    imageClassName: BIN_CLOSEUP_CLASS,
    items: ['Latas de bebidas y conservas', 'Tapas metálicas limpias', 'Aerosoles vacíos y chatarra pequeña'],
    avoid: 'No depositar pilas, baterías ni envases con químicos tóxicos.',
    swatchClass: 'bg-[#EAB308] text-[#143326]',
    ringClass: 'border-[#EAB308]/45 bg-[#FEF9C3]/60',
    pillClass: 'bg-[#EAB308]/20 text-[#713F12]',
  },
]

export const INITIAL_RECYCLE_POINTS = [
  {
    id: 'pt-iquitos-1',
    distrito: 'Iquitos',
    nombre: 'Punto Limpio Plaza Sargento Lores / Centro',
    horarios: 'Lunes a sábado · 8:00 a. m. - 4:00 p. m.',
    rutasRecoleccion: 'Eje Jr. Próspero, Av. Grau y calles aledañas (martes y jueves)',
    puntosLimpios: 'Estación de segregación (plástico, cartón, vidrio y latas)',
    asociacionesRecicladores: 'Asociación EcoSelva Iquitos',
    datosMunicipales: 'Subgerencia de Gestión Ambiental - MPM (Maynas)',
  },
  {
    id: 'pt-punchana-1',
    distrito: 'Punchana',
    nombre: 'Centro de Acopio Av. La Marina',
    horarios: 'Martes a domingo · 7:30 a. m. - 2:00 p. m.',
    rutasRecoleccion: 'Av. La Marina, Bellavista Nanay y zona portuaria (lunes, miércoles y viernes)',
    puntosLimpios: 'Contenedores diferenciados frente al parque zonal de Punchana',
    asociacionesRecicladores: 'Recicladores Unidos del Nanay',
    datosMunicipales: 'Gerencia de Servicios Públicos - Municipalidad Distrital de Punchana',
  },
  {
    id: 'pt-belen-1',
    distrito: 'Belén',
    nombre: 'Módulo Verde Zona Baja y Mercado de Belén',
    horarios: 'Lunes a sábado · 6:30 a. m. - 1:30 p. m.',
    rutasRecoleccion: 'Calle 9 de Diciembre, Av. Participación y embarcadero del Itaya',
    puntosLimpios: 'Acopio de orgánicos para compostaje y botellas PET',
    asociacionesRecicladores: 'Colectivo Manos Limpias del Itaya',
    datosMunicipales: 'Unidad de Residuos Sólidos - Municipalidad Distrital de Belén',
  },
  {
    id: 'pt-sjb-1',
    distrito: 'San Juan Bautista',
    nombre: 'EcoEstación Av. Quiñones y Moronacocha',
    horarios: 'Lunes a viernes · 8:00 a. m. - 5:00 p. m.',
    rutasRecoleccion: 'Av. José Abelardo Quiñones, Secada Vignetta y entorno Moronacocha',
    puntosLimpios: 'Punto limpio escolar y acopio vecinal de reciclables secos',
    asociacionesRecicladores: 'Asociación Guardianes de Moronacocha',
    datosMunicipales: 'Gerencia Ambiental - Municipalidad Distrital de San Juan Bautista',
  },
]

export const JOIN_ACTIONS = [
  {
    id: 'limpieza',
    title: 'Jornadas de limpieza de ríos y quebradas',
    tag: 'Voluntariado de campo',
    description:
      'Súmate a las brigadas vecinales para retirar plásticos y desechos de las riberas del Amazonas, Itaya, Nanay y la laguna Moronacocha.',
    ctaLabel: 'Quiero ir a una jornada',
    reportType: 'Voluntariado en limpieza de ríos y quebradas',
  },
  {
    id: 'escuelas',
    title: 'Campañas escolares y universitarias',
    tag: 'Educación ambiental',
    description:
      'Organiza talleres de las 3R, concursos de reciclaje y puntos limpios en colegios, institutos y universidades de Loreto.',
    ctaLabel: 'Proponer campaña educativa',
    reportType: 'Campaña escolar o universitaria',
  },
  {
    id: 'mercados',
    title: 'Acciones responsables en mercados y bodegas',
    tag: 'Comercio sostenible',
    description:
      'Promueve la separación de orgánicos, el uso de bolsas reutilizables y la entrega ordenada de cartón y plásticos en puestos y bodegas de barrio.',
    ctaLabel: 'Sumar mi mercado o bodega',
    reportType: 'Alianza con mercado o bodega',
  },
]

