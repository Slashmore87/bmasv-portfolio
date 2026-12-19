export type Lang = 'es' | 'en';

export const TIPOS = {
  arq: { es: 'Arquitectura', en: 'Architecture', esPl: 'Arquitectura', enPl: 'Architecture', color: '#B0473A' },
  con: { es: 'Concurso', en: 'Competition', esPl: 'Concursos', enPl: 'Competitions', color: '#3F86B8' },
  ase: { es: 'Asesoría', en: 'Consulting', esPl: 'Asesorías', enPl: 'Consulting', color: '#5F8A68' },
  lic: { es: 'Licitación', en: 'Public tender', esPl: 'Licitaciones', enPl: 'Public tenders', color: '#C98A3C' },
} as const;
export type Tipo = keyof typeof TIPOS;

export const PROGRAMAS = {
  vu: { es: 'Vivienda unifamiliar', en: 'Single-family housing', color: '#B0473A' },
  vc: { es: 'Vivienda colectiva', en: 'Collective housing', color: '#C98A3C' },
  edu: { es: 'Educación', en: 'Education', color: '#3F86B8' },
  cul: { es: 'Cultura', en: 'Culture', color: '#7A5C99' },
  eqp: { es: 'Equipamiento público', en: 'Public facilities', color: '#5F8A68' },
  com: { es: 'Oficinas y comercio', en: 'Offices and retail', color: '#8C7A5B' },
  esp: { es: 'Espacio público y ciudad', en: 'Public space and city', color: '#3E9C9A' },
} as const;
export type Programa = keyof typeof PROGRAMAS;

const S = {
  es: {
    proyectos: 'Proyectos', herramientas: 'Herramientas', prensa: 'Prensa', estudio: 'Estudio', contacto: 'Contacto',
    arquitectos: 'ARQUITECTOS', todos: 'Todos', grilla: 'Grilla', lista: 'Lista', de: 'de',
    anio: 'Año', proyecto: 'Proyecto', tipo: 'Tipo', volver: 'Todos los proyectos',
    ubicacion: 'Ubicación', superficie: 'Superficie', mandante: 'Mandante', estado: 'Estado', colaboradores: 'Con', fotografia: 'Fotografía',
    anterior: 'Anterior', siguiente: 'Siguiente', filtrar: 'Filtrar por tipo', programa: 'Programa', filtrarProg: 'Filtrar por programa', vista: 'Vista',
    nombre: 'Nombre', correo: 'Correo', mensaje: 'Mensaje', enviar: 'Enviar', alianzas: 'Alianzas',
    cevSub: 'Herramientas para la Certificación Energética de Viviendas (CEV), Chile.',
    iterador: 'Dibuja la vivienda en planta, alzado y 3D, ajusta la envolvente, las ventanas, las protecciones solares y el entorno, y obtén en segundos una estimación de la calificación energética (letra, ahorro y demanda), con un motor que reproduce la metodología PBTD v2.2. Gratis y de código abierto. Uso referencial: no reemplaza la calificación oficial.',
    usarNav: 'Usar en el navegador', descWin: 'Descargar para Windows', codigo: 'Código fuente',
    cevkit: 'Set de herramientas gratuitas para Rhino y Grasshopper que acelera la precertificación energética de viviendas en Chile. Pensado para oficinas, SERVIU y equipos municipales que necesitan decisiones tempranas con trazabilidad. No es una herramienta oficial y está en desarrollo constante.',
    descZip: 'Descargar CEVkit (v0.9 alpha)', guia: 'Guía de instalación (PDF)', modelo: 'Modelo de ejemplo (.3dm)',
    gracias: 'Gracias, recibimos tu mensaje. Te responderemos pronto.', imagen: 'imagen', derechos: 'Todos los derechos reservados.',
  },
  en: {
    proyectos: 'Projects', herramientas: 'Tools', prensa: 'Press', estudio: 'Studio', contacto: 'Contact',
    arquitectos: 'ARCHITECTS', todos: 'All', grilla: 'Grid', lista: 'List', de: 'of',
    anio: 'Year', proyecto: 'Project', tipo: 'Type', volver: 'All projects',
    ubicacion: 'Location', superficie: 'Area', mandante: 'Client', estado: 'Status', colaboradores: 'With', fotografia: 'Photography',
    anterior: 'Previous', siguiente: 'Next', filtrar: 'Filter by type', programa: 'Programme', filtrarProg: 'Filter by programme', vista: 'View',
    nombre: 'Name', correo: 'Email', mensaje: 'Message', enviar: 'Send', alianzas: 'Partners',
    cevSub: 'Tools for Chile’s residential energy rating (CEV).',
    iterador: 'Draw the house in plan, elevation and 3D, adjust the envelope, windows, shading and surroundings, and get an instant estimate of the energy rating (grade, savings and demand) with an engine that reproduces the PBTD v2.2 method. Free and open source. For reference only: it does not replace the official rating.',
    usarNav: 'Use in the browser', descWin: 'Download for Windows', codigo: 'Source code',
    cevkit: 'A free toolset for Rhino and Grasshopper that speeds up the energy pre-rating of homes in Chile. Built for practices, SERVIU and municipal teams that need early, traceable decisions. Not an official tool; under continuous development.',
    descZip: 'Download CEVkit (v0.9 alpha)', guia: 'Installation guide (PDF)', modelo: 'Sample model (.3dm)',
    gracias: 'Thank you, we got your message. We will reply soon.', imagen: 'image', derechos: 'All rights reserved.',
  },
} as const;

export const t = (lang: Lang) => S[lang];
export const pre = (lang: Lang) => (lang === 'en' ? '/en' : '');
