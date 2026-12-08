// Textos de la interfaz (botones, etiquetas, avisos) en cada idioma.
// El contenido (biografía, proyectos, formación…) está en src/data/content.

const es = {
  seo: {
    siteName: 'Miguel Pinedo · Ciberseguridad y sistemas',
    ogAlt: 'Miguel Pinedo · Técnico en ciberseguridad y sistemas. Laboratorio SOC con Wazuh, informes de incidentes y desarrollo web seguro.',
  },
  header: { home: 'Ir al inicio', cv: 'Descargar o ver el CV de Miguel Pinedo en PDF', language: 'Idioma', search: 'Buscar', skip: 'Saltar al contenido principal' },
  transition: { '/': 'Inicio', '/sobre-mi': 'Sobre mí', '/proyectos': 'Proyectos', '/estudios': 'Formación', '/contacto': 'Contacto', caseStudy: 'Caso de estudio', project: 'Proyecto' },
  card: { caseStudy: 'caso de estudio', viewDemo: 'ver demo', viewCode: 'ver código', demo: 'demo', code: 'código', opensDemo: '(abre la demo en una pestaña nueva)', opensCode: '(abre el código en una pestaña nueva)', results: 'Resultados de', details: 'ver ficha' },
  featured: { label: '// 01 - proyecto destacado', all: 'todos los proyectos →', openCase: 'abrir caso de estudio →', reports: 'informes publicados', viewCase: 'ver caso de estudio', alsoBuilt: 'también he construido', project: 'proyecto', newTab: '(se abre en una pestaña nueva)' },
  scroll: { backToTop: 'volver arriba', rail: 'Control lateral de desplazamiento', thumb: 'Desplazamiento de página', ofPage: 'de la página' },
  form: {
    subject: 'Contacto desde tu portafolio', name: 'Nombre', email: 'Correo', extra: 'Empresa o teléfono', optional: '(opcional)', message: 'Mensaje',
    send: 'enviar mensaje', sending: 'enviando…',
    sent: '¡Mensaje enviado! Te responderé lo antes posible.', error: 'No se pudo enviar. Prueba de nuevo o escríbeme directamente al correo.',
  },
  report: {
    evidence: 'Evidencia del informe', download: 'Descargar archivo', print: 'imprimir / guardar PDF', label: '// caso de estudio · ',
    breadcrumbs: 'Ruta de navegación', projects: 'proyectos', reports: 'informes', back: '← volver al proyecto', backToList: '← volver a casos de estudio',
    notFound: 'Informe no encontrado · Miguel Pinedo', spanishOnly: '',
    tocTitle: 'Índice', tocAria: 'Índice de secciones del informe', readTime: (min) => `~${min} min de lectura`, sectionsCount: (n) => `${n} secciones`,
    copy: 'copiar', copied: 'copiado ✓', copyCodeAria: 'Copiar bloque de código',
    lightboxClose: 'Cerrar visor', lightboxPrev: 'Evidencia anterior', lightboxNext: 'Siguiente evidencia', lightboxZoom: 'Ampliar imagen', lightboxOpen: 'Abrir original ↗',
    prevReport: '← informe anterior', nextReport: 'siguiente informe →',
  },
  reportsIndex: {
    label: '// documentación técnica', title: 'Casos de estudio', open: 'Abrir documentación técnica',
    intro: (title) => `${title} · guías, informes y casos de estudio.`,
    metaTitle: (title) => `Casos de estudio · ${title} · Miguel Pinedo`,
    metaDescription: (title) => `Documentación técnica del proyecto ${title}: guías, informes y casos de estudio con evidencias.`,
    empty: 'Todavía no hay documentación publicada para este proyecto.', back: '← volver al proyecto', notFound: 'Proyecto no encontrado · Miguel Pinedo',
  },
  home: { profileLabel: '// 02 - perfil', seeProfile: 'ver perfil y experiencia →', statsLabel: 'Cifras clave' },
  projects: {
    metaTitle: 'Proyectos - Miguel Pinedo',
    metaDescription: 'Proyectos de Miguel Pinedo: laboratorio SOC con Wazuh, CyberProject MiniSOC SIEM, COSMIC Linux, StagePlot Studio, RepoPulse, FluidLab 3D, SoundForge y webs en Vercel.',
    label: '// 02 - proyectos', title: 'Trabajo seleccionado',
    filterAll: 'Todos', filterLab: 'Ciberseguridad y Sistemas', filterApp: 'Aplicaciones', filterWeb: 'Web',
    searchPlaceholder: 'Filtrar por tecnología, herramienta o nombre…',
    clearFilter: 'Limpiar filtro',
    showing: (visible, total) => `${visible} de ${total} proyectos`,
    empty: 'No hay proyectos que coincidan con ese filtro.',
  },
  project: {
    label: '// proyecto seleccionado', openCase: 'abrir caso de estudio →', back: '← volver a proyectos', notFound: 'Proyecto no encontrado · Miguel Pinedo',
    docsTitle: 'Documentación e informes', stackTitle: 'Tecnologías', linksTitle: 'Accesos', openDemo: 'abrir demo ↗', openCode: 'ver código en GitHub ↗',
    prevProject: '← proyecto anterior', nextProject: 'siguiente proyecto →', clickToZoom: 'clic para ampliar',
  },
  about: {
    capabilitiesLabel: '// capacidades', capabilitiesTitle: 'Qué sé hacer', illustration: 'Ilustración de', opsAria: 'capacidades',
    opsLive: 'matriz de capacidades activa', opsNodes: 'nodos activos',
  },
  contact: {
    orWrite: 'o escríbeme directamente',
  },
  palette: {
    title: 'Buscar en el portafolio', placeholder: 'busca una página, un proyecto o una acción…', close: 'Cerrar la búsqueda',
    pages: 'páginas', projects: 'proyectos', project: 'proyecto', caseStudy: 'Caso de estudio', caseStudyHint: 'informe',
    actions: 'acciones', cv: 'Descargar el CV', email: 'Escribirme un correo', terminal: 'Abrir la terminal',
    lightsOff: 'Apagar las luces', lightsOn: 'Encender las luces', lightsHint: 'encender luz · Esc', top: 'Volver arriba',
    language: 'idioma', empty: 'sin resultados', move: 'moverse', open: 'abrir', closeKey: 'cerrar',
  },
  effects: {
    consoleHello: '¿Curioseando el código? Eso me gusta.\nEsta web la he diseñado y programado yo. Si buscas a alguien así para tu equipo: mpinedofaci@gmail.com\nPista: en la terminal de la portada escribe «ctf».',
    away: '⏸ sesión en pausa · Miguel Pinedo', konami: '↑↑↓↓←→←→BA · modo hacker activado',
  },
  footer: { paletteHint: 'busca con' },
  notFound: {
    label: '// ERROR 404 · PÁGINA NO ENCONTRADA',
    description: 'La página que buscas no existe o ha cambiado de dirección.',
    back: 'Volver al inicio →',
    lost: '(el paquete se perdió)', unreachable: 'destino inalcanzable', closest: '¿buscabas esto? →', tryPalette: 'busca lo que quieras con',
  },
  hero: {
    terminal: 'Terminal interactiva', close: 'Cerrar terminal', closeTitle: 'Cerrar', minimize: 'Minimizar terminal', minimizeTitle: 'Minimizar',
    maximize: 'Maximizar terminal', maximizeTitle: 'Maximizar', restoreSize: 'Restaurar tamaño de terminal', restoreTitle: 'Restaurar',
    input: 'Escribe un comando (prueba help)', placeholder: 'escribe help…', skip: 'saltar ›', try: 'prueba',
    restore: 'Restaurar terminal', open: 'Abrir terminal', drop: '⌂ suelta la terminal aquí para acoplarla', restoreWindow: 'Restaurar ventana de terminal',
    hintStart: 'arrastra la barra y ', hintThrow: 'lánzala', hintEnd: ' contra el texto', hintLetters: ' · tira de las letras', hintType: ' · escribe ', hintClosed: 'la terminal sigue aquí cuando la necesites',
    click: 'clic →', user: 'visitante',
  },
};

const en = {
  seo: {
    siteName: 'Miguel Pinedo · Cybersecurity & Systems',
    ogAlt: 'Miguel Pinedo · Cybersecurity and systems technician. SOC lab with Wazuh, incident reports and secure web development.',
  },
  header: { home: 'Go to home page', cv: "Download or view Miguel Pinedo's CV (PDF)", language: 'Language', search: 'Search', skip: 'Skip to main content' },
  transition: { '/': 'Home', '/sobre-mi': 'About me', '/proyectos': 'Projects', '/estudios': 'Education', '/contacto': 'Contact', caseStudy: 'Case study', project: 'Project' },
  card: { caseStudy: 'case study', viewDemo: 'view demo', viewCode: 'view code', demo: 'demo', code: 'code', opensDemo: '(opens the demo in a new tab)', opensCode: '(opens the code in a new tab)', results: 'Results of', details: 'overview' },
  featured: { label: '// 01 - featured project', all: 'all projects →', openCase: 'open case study →', reports: 'published reports', viewCase: 'view case study', alsoBuilt: 'I have also built', project: 'project', newTab: '(opens in a new tab)' },
  scroll: { backToTop: 'back to top', rail: 'Side scroll control', thumb: 'Page scroll', ofPage: 'of the page' },
  form: {
    subject: 'Contact from your portfolio', name: 'Name', email: 'Email', extra: 'Company or phone', optional: '(optional)', message: 'Message',
    send: 'send message', sending: 'sending…',
    sent: 'Message sent! I will get back to you as soon as possible.', error: 'It could not be sent. Try again or email me directly.',
  },
  report: {
    evidence: 'Report evidence', download: 'Download file', print: 'print / save as PDF', label: '// case study · ',
    breadcrumbs: 'Breadcrumb', projects: 'projects', reports: 'reports', back: '← back to the project', backToList: '← back to case studies',
    notFound: 'Report not found · Miguel Pinedo', spanishOnly: 'This document is only available in Spanish.',
    tocTitle: 'On this page', tocAria: 'Report table of contents', readTime: (min) => `~${min} min read`, sectionsCount: (n) => `${n} sections`,
    copy: 'copy', copied: 'copied ✓', copyCodeAria: 'Copy code block',
    lightboxClose: 'Close viewer', lightboxPrev: 'Previous evidence', lightboxNext: 'Next evidence', lightboxZoom: 'Zoom image', lightboxOpen: 'Open original ↗',
    prevReport: '← previous report', nextReport: 'next report →',
  },
  reportsIndex: {
    label: '// technical documentation', title: 'Case studies', open: 'Open technical documentation',
    intro: (title) => `${title} · guides, reports and case studies (in Spanish).`,
    metaTitle: (title) => `Case studies · ${title} · Miguel Pinedo`,
    metaDescription: (title) => `Technical documentation for ${title}: guides, reports and case studies with evidence (in Spanish).`,
    empty: 'There is no documentation for this project yet.', back: '← back to the project', notFound: 'Project not found · Miguel Pinedo',
  },
  home: { profileLabel: '// 02 - profile', seeProfile: 'see profile and experience →', statsLabel: 'Key figures' },
  projects: {
    metaTitle: 'Projects - Miguel Pinedo',
    metaDescription: 'Projects by Miguel Pinedo: Wazuh SOC lab, CyberProject MiniSOC SIEM, COSMIC Linux themes, StagePlot Studio, RepoPulse, FluidLab 3D, SoundForge and websites on Vercel.',
    label: '// 02 - projects', title: 'Selected work',
    filterAll: 'All', filterLab: 'Cybersecurity & Systems', filterApp: 'Applications', filterWeb: 'Web',
    searchPlaceholder: 'Filter by tech, tool or project name…',
    clearFilter: 'Clear filter',
    showing: (visible, total) => `${visible} of ${total} projects`,
    empty: 'No projects match that filter.',
  },
  project: {
    label: '// selected project', openCase: 'open case study →', back: '← back to projects', notFound: 'Project not found · Miguel Pinedo',
    docsTitle: 'Documentation & reports', stackTitle: 'Tech stack', linksTitle: 'Links', openDemo: 'open demo ↗', openCode: 'view code on GitHub ↗',
    prevProject: '← previous project', nextProject: 'next project →', clickToZoom: 'click to inspect',
  },
  about: {
    capabilitiesLabel: '// capabilities', capabilitiesTitle: 'What I can do', illustration: 'Illustration of', opsAria: 'capabilities',
    opsLive: 'live capability matrix', opsNodes: 'nodes online',
  },
  contact: {
    orWrite: 'or email me directly',
  },
  palette: {
    title: 'Search the portfolio', placeholder: 'search for a page, a project or an action…', close: 'Close search',
    pages: 'pages', projects: 'projects', project: 'project', caseStudy: 'Case study', caseStudyHint: 'report',
    actions: 'actions', cv: 'Download the CV', email: 'Send me an email', terminal: 'Open the terminal',
    lightsOff: 'Turn the lights off', lightsOn: 'Turn the lights on', lightsHint: 'lights on · Esc', top: 'Back to top',
    language: 'language', empty: 'no results', move: 'move', open: 'open', closeKey: 'close',
  },
  effects: {
    consoleHello: 'Poking around the code? I like that.\nI designed and built this site myself. If you are looking for someone like that for your team: mpinedofaci@gmail.com\nHint: type "ctf" in the terminal on the home page.',
    away: '⏸ session paused · Miguel Pinedo', konami: '↑↑↓↓←→←→BA · hacker mode on',
  },
  footer: { paletteHint: 'search with' },
  notFound: {
    label: '// ERROR 404 · PAGE NOT FOUND',
    description: 'The page you are looking for does not exist or has moved.',
    back: 'Back to the home page →',
    lost: '(packet lost)', unreachable: 'destination unreachable', closest: 'were you looking for this? →', tryPalette: 'search for anything with',
  },
  hero: {
    terminal: 'Interactive terminal', close: 'Close terminal', closeTitle: 'Close', minimize: 'Minimise terminal', minimizeTitle: 'Minimise',
    maximize: 'Maximise terminal', maximizeTitle: 'Maximise', restoreSize: 'Restore terminal size', restoreTitle: 'Restore',
    input: 'Type a command (try help)', placeholder: 'type help…', skip: 'skip ›', try: 'try',
    restore: 'Restore terminal', open: 'Open terminal', drop: '⌂ drop the terminal here to dock it', restoreWindow: 'Restore terminal window',
    hintStart: 'drag the title bar and ', hintThrow: 'throw it', hintEnd: ' at the text', hintLetters: ' · pull the letters', hintType: ' · type ', hintClosed: 'the terminal is still here when you need it',
    click: 'click →', user: 'visitor',
  },
};

const ca = {
  seo: {
    siteName: 'Miguel Pinedo · Ciberseguretat i sistemes',
    ogAlt: 'Miguel Pinedo · Tècnic en ciberseguretat i sistemes. Laboratori SOC amb Wazuh, informes d’incidents i desenvolupament web segur.',
  },
  header: { home: 'Anar a l’inici', cv: 'Descarregar o veure el CV de Miguel Pinedo en PDF', language: 'Idioma', search: 'Cercar', skip: 'Saltar al contingut principal' },
  transition: { '/': 'Inici', '/sobre-mi': 'Sobre mi', '/proyectos': 'Projectes', '/estudios': 'Formació', '/contacto': 'Contacte', caseStudy: 'Cas d’estudi', project: 'Projecte' },
  card: { caseStudy: 'cas d’estudi', viewDemo: 'veure demo', viewCode: 'veure codi', demo: 'demo', code: 'codi', opensDemo: '(obre la demo en una pestanya nova)', opensCode: '(obre el codi en una pestanya nova)', results: 'Resultats de', details: 'veure fitxa' },
  featured: { label: '// 01 - projecte destacat', all: 'tots els projectes →', openCase: 'obrir cas d’estudi →', reports: 'informes publicats', viewCase: 'veure cas d’estudi', alsoBuilt: 'també he construït', project: 'projecte', newTab: '(s’obre en una pestanya nova)' },
  scroll: { backToTop: 'tornar amunt', rail: 'Control lateral de desplaçament', thumb: 'Desplaçament de pàgina', ofPage: 'de la pàgina' },
  form: {
    subject: 'Contacte des del teu portafoli', name: 'Nom', email: 'Correu', extra: 'Empresa o telèfon', optional: '(opcional)', message: 'Missatge',
    send: 'enviar missatge', sending: 'enviant…',
    sent: 'Missatge enviat! Et respondré tan aviat com pugui.', error: 'No s’ha pogut enviar. Torna-ho a provar o escriu-me directament al correu.',
  },
  report: {
    evidence: 'Evidència de l’informe', download: 'Descarregar fitxer', print: 'imprimir / desar en PDF', label: '// cas d’estudi · ',
    breadcrumbs: 'Ruta de navegació', projects: 'projectes', reports: 'informes', back: '← tornar al projecte', backToList: '← tornar als casos d’estudi',
    notFound: 'Informe no trobat · Miguel Pinedo', spanishOnly: 'Aquest document només està disponible en castellà.',
    tocTitle: 'Índex', tocAria: 'Índex de seccions de l’informe', readTime: (min) => `~${min} min de lectura`, sectionsCount: (n) => `${n} seccions`,
    copy: 'copiar', copied: 'copiat ✓', copyCodeAria: 'Copiar bloc de codi',
    lightboxClose: 'Tancar el visor', lightboxPrev: 'Evidència anterior', lightboxNext: 'Evidència següent', lightboxZoom: 'Ampliar imatge', lightboxOpen: 'Obrir original ↗',
    prevReport: '← informe anterior', nextReport: 'informe següent →',
  },
  reportsIndex: {
    label: '// documentació tècnica', title: 'Casos d’estudi', open: 'Obrir documentació tècnica',
    intro: (title) => `${title} · guies, informes i casos d’estudi (en castellà).`,
    metaTitle: (title) => `Casos d’estudi · ${title} · Miguel Pinedo`,
    metaDescription: (title) => `Documentació tècnica del projecte ${title}: guies, informes i casos d’estudi amb evidències (en castellà).`,
    empty: 'Encara no hi ha documentació publicada per a aquest projecte.', back: '← tornar al projecte', notFound: 'Projecte no trobat · Miguel Pinedo',
  },
  home: { profileLabel: '// 02 - perfil', seeProfile: 'veure perfil i experiència →', statsLabel: 'Xifres clau' },
  projects: {
    metaTitle: 'Projectes - Miguel Pinedo',
    metaDescription: 'Projectes de Miguel Pinedo: laboratori SOC amb Wazuh, CyberProject MiniSOC SIEM, COSMIC Linux, StagePlot Studio, RepoPulse, FluidLab 3D, SoundForge i webs a Vercel.',
    label: '// 02 - projectes', title: 'Treball seleccionat',
    filterAll: 'Tots', filterLab: 'Ciberseguretat i Sistemes', filterApp: 'Aplicacions', filterWeb: 'Web',
    searchPlaceholder: 'Filtrar per tecnologia, eina o nom…',
    clearFilter: 'Netejar filtre',
    showing: (visible, total) => `${visible} de ${total} projectes`,
    empty: 'No hi ha cap projecte que coincideixi amb aquest filtre.',
  },
  project: {
    label: '// projecte seleccionat', openCase: 'obrir cas d’estudi →', back: '← tornar als projectes', notFound: 'Projecte no trobat · Miguel Pinedo',
    docsTitle: 'Documentació i informes', stackTitle: 'Tecnologies', linksTitle: 'Accessos', openDemo: 'obrir demo ↗', openCode: 'veure codi a GitHub ↗',
    prevProject: '← projecte anterior', nextProject: 'projecte següent →', clickToZoom: 'clic per ampliar',
  },
  about: {
    capabilitiesLabel: '// capacitats', capabilitiesTitle: 'Què sé fer', illustration: 'Il·lustració de', opsAria: 'capacitats',
    opsLive: 'matriu de capacitats activa', opsNodes: 'nodes actius',
  },
  contact: {
    orWrite: 'o escriu-me directament',
  },
  palette: {
    title: 'Cercar al portafoli', placeholder: 'cerca una pàgina, un projecte o una acció…', close: 'Tancar la cerca',
    pages: 'pàgines', projects: 'projectes', project: 'projecte', caseStudy: 'Cas d’estudi', caseStudyHint: 'informe',
    actions: 'accions', cv: 'Descarregar el CV', email: 'Escriure’m un correu', terminal: 'Obrir el terminal',
    lightsOff: 'Apagar els llums', lightsOn: 'Encendre els llums', lightsHint: 'encendre el llum · Esc', top: 'Tornar amunt',
    language: 'idioma', empty: 'cap resultat', move: 'moure’s', open: 'obrir', closeKey: 'tancar',
  },
  effects: {
    consoleHello: 'Tafanejant el codi? Això m’agrada.\nAquesta web l’he dissenyada i programada jo. Si busques algú així per al teu equip: mpinedofaci@gmail.com\nPista: al terminal de la portada escriu «ctf».',
    away: '⏸ sessió en pausa · Miguel Pinedo', konami: '↑↑↓↓←→←→BA · mode hacker activat',
  },
  footer: { paletteHint: 'cerca amb' },
  notFound: {
    label: '// ERROR 404 · PÀGINA NO TROBADA',
    description: 'La pàgina que busques no existeix o ha canviat d’adreça.',
    back: 'Tornar a l’inici →',
    lost: '(el paquet s’ha perdut)', unreachable: 'destinació inabastable', closest: 'buscaves això? →', tryPalette: 'cerca el que vulguis amb',
  },
  hero: {
    terminal: 'Terminal interactiu', close: 'Tancar el terminal', closeTitle: 'Tancar', minimize: 'Minimitzar el terminal', minimizeTitle: 'Minimitzar',
    maximize: 'Maximitzar el terminal', maximizeTitle: 'Maximitzar', restoreSize: 'Restaurar la mida del terminal', restoreTitle: 'Restaurar',
    input: 'Escriu una ordre (prova help)', placeholder: 'escriu help…', skip: 'saltar ›', try: 'prova',
    restore: 'Restaurar el terminal', open: 'Obrir el terminal', drop: '⌂ deixa anar el terminal aquí per acoblar-lo', restoreWindow: 'Restaurar la finestra del terminal',
    hintStart: 'arrossega la barra i ', hintThrow: 'llança’l', hintEnd: ' contra el text', hintLetters: ' · estira les lletres', hintType: ' · escriu ', hintClosed: 'el terminal continua aquí quan el necessitis',
    click: 'clic →', user: 'visitant',
  },
};

export const ui = { es, en, ca };

export const t = (lang) => ui[lang] || ui.es;
