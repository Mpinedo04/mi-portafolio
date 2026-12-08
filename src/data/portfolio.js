export const siteSettings = {
  brandName: 'Miguel Pinedo',
  cvUrl: '/assets/CV_Miguel_Pinedo_moderno.pdf',
  navigation: [
    { label: 'sobre mí', href: '/sobre-mi' },
    { label: 'proyectos', href: '/proyectos' },
    { label: 'estudios', href: '/estudios' },
    { label: 'contacto', href: '/contacto' },
  ],
  seo: { metaTitle: 'Miguel Pinedo · Ciberseguridad y sistemas', metaDescription: 'Portafolio de Miguel Pinedo, Técnico Superior en ASIX con perfil de ciberseguridad: laboratorio SOC con Wazuh, informes de incidentes, administración de sistemas y desarrollo web seguro.' },
};

export const homeContent = {
  prefix: '// TÉCNICO EN CIBERSEGURIDAD Y SISTEMAS',
  firstName: 'Miguel',
  lastName: 'Pinedo',
  tagline: 'Listo para defender sistemas y redes desde mi primer puesto.',
  terminalTitle: 'scan.sh - bash',
  terminalLines: [
    { delayMs: 0, type: 'cmd', text: 'whoami' },
    { delayMs: 600, type: 'out', text: 'miguel.pinedo - técnico superior ASIX' },
    { delayMs: 1100, type: 'cmd', text: 'cat skills.txt' },
    { delayMs: 1700, type: 'ok', text: '[OK] Hacking ético      - nota 9' },
    { delayMs: 2100, type: 'ok', text: '[OK] Seguridad y HA     - nota 9' },
    { delayMs: 2500, type: 'ok', text: '[OK] SIEM con Wazuh     - lab propio' },
    { delayMs: 2900, type: 'ok', text: '[OK] Windows y Linux    - administración' },
    { delayMs: 3300, type: 'warn', text: '[~]  Red Team          - aprendiendo' },
    { delayMs: 3800, type: 'cmd', text: 'echo "open to work"' },
    { delayMs: 4400, type: 'out', text: 'open to work' },
    { delayMs: 4900, type: 'cursor', text: '' },
  ],
  // Cifras clave bajo el hero (cuentan desde cero al aparecer).
  stats: [
    { value: 8.01, decimals: 2, label: 'nota final del ASIX' },
    { value: 383, suffix: 'h', label: 'de prácticas en empresa' },
    { value: 3, label: 'informes de incidentes' },
    { value: 3, label: 'idiomas · es · ca · en B1' },
  ],
  primaryCta: { label: 'ver proyectos', href: '/proyectos' },
  secondaryCta: { label: 'contactar', href: '/contacto' },
  introTitle: 'Técnico en ciberseguridad y sistemas',
  introBody: 'Técnico Superior en ASIX con perfil de ciberseguridad (nota final 8,01). Administro sistemas Windows y Linux, monto entornos de detección con Wazuh y desarrollo aplicaciones web con la seguridad en el diseño. Busco mi primer puesto en un SOC o en administración de sistemas.',
  seo: { metaTitle: 'Miguel Pinedo · Ciberseguridad y sistemas', metaDescription: 'Portafolio de Miguel Pinedo, Técnico Superior en ASIX con perfil de ciberseguridad: laboratorio SOC con Wazuh, informes de incidentes, administración de sistemas y desarrollo web seguro.' },
};

export const aboutContent = {
  sectionLabel: '// 01 - sobre mí',
  sectionTitle: 'Perfil',
  bio: [
    'Soy Técnico Superior en Administración de Sistemas Informáticos en Red (ASIX) con perfil de ciberseguridad, con una nota final de 8,01. Antes cursé el Grado Medio de Sistemas Microinformáticos y Redes.',
    'Aprendo construyendo: he montado un laboratorio SOC con Wazuh en el que provoco, detecto y documento ataques, y he desarrollado StagePlot Studio, una aplicación de pago con su propio sistema de cuentas, licencias y seguridad por capas.',
    'Busco mi primer puesto en ciberseguridad (SOC, blue team) o en administración de sistemas, en un equipo donde seguir aprendiendo y aportar desde el primer día.',
  ],
  skills: [
    { name: 'Seguridad defensiva', detail: 'Wazuh / Sysmon / SIEM' },
    { name: 'Hacking ético', detail: 'Pentesting web / OWASP' },
    { name: 'Redes', detail: 'Wireshark / Nmap / Cortafuegos' },
    { name: 'Sistemas', detail: 'Windows Server / Linux' },
    { name: 'Scripting', detail: 'Bash / Python' },
    { name: 'Desarrollo web', detail: 'React / Next.js / Supabase' },
  ],
  seo: { metaTitle: 'Sobre mí - Miguel Pinedo', metaDescription: 'Perfil de Miguel Pinedo: Técnico Superior en ASIX con perfil de ciberseguridad, prácticas en empresa, laboratorio SOC propio y desarrollo web seguro.' },
};

export const experienceContent = {
  sectionLabel: '// experiencia',
  title: 'Experiencia',
  items: [
    {
      role: 'Diseño, Desarrollo Web y Labs Técnicos',
      company: 'Proyectos personales',
      period: 'Indefinido',
      detail: 'Desarrollo de páginas y aplicaciones web a medida (portafolios, webs corporativas y apps interactivas como StagePlot Studio) con herramientas de IA y automatización, además de laboratorios propios de sistemas y ciberseguridad (SIEM con Wazuh y utilidades en Python).',
    },
    {
      role: 'Técnico de Ciberseguridad y Redes (Prácticas ASIX)',
      company: 'Simón Coll',
      period: '2025 – 2026 · 6 meses',
      detail: 'Revisión y análisis de logs para detectar anomalías y posibles vulnerabilidades en la red corporativa. Estudio de planos de red y simulación en Cisco Packet Tracer con propuesta de topología optimizada (383 h FCT).',
    },
    {
      role: 'Informático en Prácticas (SMX)',
      company: 'Finques Pardas',
      period: '9 meses',
      detail: 'Apoyo diario en ofimática, gestión y control de redes sociales corporativas y soporte técnico puntual en diagnóstico y reparación de equipos informáticos.',
    },
  ],
  others: 'Otros trabajos: camarero de eventos y restauración en La Bastilla (Zaragoza, 9 meses) y monitor de transporte escolar en Interim Group (6 meses).',
};

export const capabilities = [
  { node: 'SYS-01', sector: 'identity_control', iconKey: 'windows-server', title: 'Windows Server', description: 'Creación, configuración y gestión de servidores Windows: roles, usuarios, permisos, políticas y hardening base.', tags: ['AD', 'GPO', 'Roles', 'Hardening'] },
  { node: 'SYS-02', sector: 'linux_defense', iconKey: 'linux-server', title: 'Servidores Linux', description: 'Despliegue, administración y gestión de servicios Linux: permisos, SSH, automatización con Bash y bastionado.', tags: ['Bash', 'SSH', 'Servicios', 'Seguridad'] },
  { node: 'AUD-03', sector: 'system_audit', iconKey: 'systems-audit', title: 'Auditoría de sistemas', description: 'Revisión de configuraciones, exposición, logs, permisos, vulnerabilidades y buenas prácticas de seguridad.', tags: ['Logs', 'Config', 'Riesgo', 'Defensa'] },
  { node: 'NET-04', sector: 'network_analysis', iconKey: 'network-audit', title: 'Auditoría de redes', description: 'Análisis de topología, puertos, servicios, tráfico, segmentación y superficie expuesta en redes.', tags: ['Nmap', 'Wireshark', 'Puertos', 'Tráfico'] },
  { node: 'SQL-05', sector: 'database_security', iconKey: 'sql-audit', title: 'Auditoría SQL', description: 'Revisión de permisos, configuración, exposición, consultas inseguras y riesgos comunes en bases de datos SQL.', tags: ['Permisos', 'Queries', 'Exposición', 'Riesgo'] },
];

export const studiesContent = {
  sectionLabel: '// 03 - estudios',
  title: 'Formación',
  certifications: [
    {
      name: 'Grado Superior en Administración de Sistemas Informáticos en Red (ASIX)',
      issuer: 'Formación Profesional · perfil de ciberseguridad · nota final 8,01',
      year: '2023 – 2026', orderRank: 5,
      highlights: ['Proyecto final · 10', 'Ciberseguridad y hacking ético · 9', 'Seguridad y alta disponibilidad · 9', 'Prácticas en Simón Coll · 383 h'],
    },
    {
      name: 'Grado Medio en Sistemas Microinformáticos y Redes (SMX)',
      issuer: 'Formación Profesional · prácticas en Finques Pardas',
      year: '2020 – 2023', orderRank: 10,
    },
  ],
  seo: { metaTitle: 'Estudios - Miguel Pinedo', metaDescription: 'Formación de Miguel Pinedo: Grado Superior en Administración de Sistemas Informáticos en Red (ASIX) con perfil de ciberseguridad y Grado Medio en Sistemas Microinformáticos y Redes (SMX).' },
};

const projectContent = [
  {
    _id: 'project-wazuh', orderRank: 10, title: 'Laboratorio SOC con Wazuh', slug: 'laboratorio-soc-wazuh',
    subtitle: 'Proyecto principal', category: 'laboratorio', customLabel: '001 · PROYECTO PRINCIPAL',
    mainImage: '/assets/lab-soc/portada-soc-wazuh.jpg',
    mainImageAlt: 'Collage del laboratorio SOC: alertas de fuerza bruta en Wazuh, respuesta activa firewall-drop y regla personalizada 100100',
    description: 'Entorno defensivo con Windows, Linux, Sysmon y Wazuh. Incluye fuerza bruta SSH, PowerShell codificado, FIM, respuesta activa, Wireshark, tres informes profesionales y una regla propia validada sin falsos positivos.',
    tags: ['Wazuh', 'Sysmon', 'Blue Team', 'MITRE ATT&CK', 'Wireshark'],
    stats: [{ value: '4/4', label: 'escenarios' }, { value: '3', label: 'informes' }, { value: '1', label: 'regla propia' }],
    year: null, featured: true,
    externalLinks: [{ kind: 'download', label: 'regla XML ↓', url: '/config/fim_soc_lab.xml' }],
    seo: { metaTitle: 'Laboratorio SOC con Wazuh · Miguel Pinedo', metaDescription: 'Laboratorio SOC con Wazuh, Sysmon y Wireshark: fuerza bruta SSH, PowerShell codificado, integridad de archivos, respuesta activa y una regla propia validada.' },
  },
  {
    _id: 'project-minisoc', orderRank: 12, title: 'CyberProject MiniSOC SIEM', slug: 'minisoc-siem',
    subtitle: 'SIEM defensivo · Python y SQLite', category: 'laboratorio', customLabel: '',
    mainImage: '/assets/minisoc-siem-preview.svg',
    mainImageAlt: 'Consola de CyberProject MiniSOC SIEM: KPIs operativos, cola de alertas con reglas MITRE ATT&CK y tabla de eventos en SQLite',
    description: 'Dashboard defensivo de ciberseguridad construido desde cero en Python y SQLite, sin dependencias externas. Simula un centro de operaciones SOC con ingesta de eventos por interfaz y API HTTP, 7 reglas de correlación mapeadas a MITRE ATT&CK (fuerza bruta, password spray, escaneo de puertos, PowerShell sospechoso, EDR, exfiltración y escalada de privilegios) y gestión completa del ciclo de alertas.',
    tags: ['Python', 'SQLite', 'SIEM', 'Blue Team', 'MITRE ATT&CK'],
    stats: [{ value: '7', label: 'reglas MITRE' }, { value: '9', label: 'endpoints API' }, { value: '0', label: 'deps externas' }],
    year: null, featured: false,
    externalLinks: [
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/ciberproyect' },
    ],
    seo: { metaTitle: 'CyberProject MiniSOC SIEM · Miguel Pinedo', metaDescription: 'SIEM defensivo hecho en Python y SQLite sin dependencias externas: API HTTP de ingesta, 7 reglas de detección MITRE ATT&CK y consola web para analistas SOC.' },
  },
  {
    _id: 'project-cosmic-styles', orderRank: 14, title: 'COSMIC Desktop Styles v2', slug: 'temas-linux-cosmic',
    subtitle: 'Personalización Linux · Rust, GLSL y Bash', category: 'sistemas', customLabel: '',
    mainImage: '/assets/cosmic-styles-preview.svg',
    mainImageAlt: 'Estilos para el escritorio COSMIC v2: selector de cinco temas (Cyberpunk, Hacker, macOS, Windows y Minimalista), shaders GLSL y consola CLI',
    description: 'Colección de cinco estilos completos para el escritorio Linux COSMIC (Cyberpunk, Hacker, macOS, Windows y Minimalista). Cada tema combina paleta del sistema, fondos animados acelerados por GPU con shaders GLSL que se pausan automáticamente cuando una ventana cubre el escritorio, transiciones visuales, terminal con intro animada y utilidades de instalación, control y desinstalación en Bash y Python sin requerir root.',
    tags: ['Rust', 'Linux', 'Bash', 'GLSL', 'Python'],
    stats: [{ value: '5', label: 'estilos completos' }, { value: 'GPU', label: 'shaders GLSL' }, { value: 'CLI', label: 'gestión Bash' }],
    year: null, featured: false,
    externalLinks: [
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/temas-linux-personalizados' },
    ],
    seo: { metaTitle: 'COSMIC Desktop Styles v2 · Miguel Pinedo', metaDescription: 'Cinco estilos completos para el escritorio Linux COSMIC escritos en Rust, Python, GLSL y Bash con fondos animados acelerados por GPU y terminales a juego.' },
  },
  {
    _id: 'project-stageplot', orderRank: 15, title: 'StagePlot Studio', slug: 'stageplot-studio', subtitle: 'App de pago · código privado', category: 'aplicación', customLabel: '',
    mainImage: '/assets/stageplot/stageplot-editor-3d.jpg', mainImageAlt: 'Editor de StagePlot Studio: escenario en 3D con músicos, cableado y monitores, biblioteca de instrumentos y consola de 24 canales',
    description: 'Editor de stage plots en 3D para técnicos de sonido y bandas: montas el escenario arrastrando instrumentos, monitores y sub-snakes, y Auto-Patch numera los canales en un patchbay de 24 entradas y 8 auxiliares. Genera la input list y una ficha técnica imprimible, comparte el bolo con un enlace de solo lectura y se instala como app en el móvil, también sin cobertura. Detrás hay un backend propio: base de datos PostgreSQL en Supabase con seguridad por filas, acceso con código de un solo uso por email (sin contraseñas), licencias anuales con límite de dispositivos, panel de administración de clientes y pagos, y funciones en Cloudflare que solo entregan el editor a quien tiene una licencia válida.',
    tags: ['React', 'Supabase', 'PostgreSQL', 'Cloudflare Pages', 'PWA'],
    stats: [{ value: '24/8', label: 'entradas / aux' }, { value: '8', label: 'tablas con RLS' }, { value: '28', label: 'funciones SQL' }],
    year: null, featured: false,
    externalLinks: [
      { kind: 'demo', label: 'web', url: 'https://stageplot-studio.pages.dev/' },
    ], seo: { metaTitle: 'StagePlot Studio · Miguel Pinedo', metaDescription: 'App de pago para sonido en directo: editor de stage plots en 3D con patchbay, input list y ficha técnica, y backend con Supabase, licencias y control de dispositivos.' },
  },
  {
    _id: 'project-repopulse', orderRank: 16, title: 'RepoPulse', slug: 'analizador-repos',
    subtitle: 'Analizador de salud GitHub · TypeScript y React', category: 'aplicación', customLabel: '',
    mainImage: '/assets/repopulse-preview.svg',
    mainImageAlt: 'Panel de RepoPulse: índice de salud 0–100 por 5 pilares, gráfico de flujo de 30 días, Bus Factor y simulador What-If',
    description: 'Aplicación 100 % cliente que audita la salud técnica real de repositorios y organizaciones públicas de GitHub, separando la popularidad (estrellas) de la carga real de mantenimiento. Calcula una nota 0–100 con 5 pilares matemáticos, separa estrictamente issues abiertos de Pull Requests, detecta colas estancadas (+60d) y concentración de commits (Bus Factor), e incluye comparador multi-repo, simulador What-If, caché local y tests con Vitest.',
    tags: ['TypeScript', 'React', 'Vite', 'Recharts', 'Vitest'],
    stats: [{ value: '5', label: 'pilares (0–100)' }, { value: '100%', label: 'cliente + caché' }, { value: 'What-If', label: 'simulador' }],
    year: null, featured: false,
    externalLinks: [
      { kind: 'demo', label: 'demo', url: 'https://analizador-repos.vercel.app/' },
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/analizador-repos' },
    ],
    seo: { metaTitle: 'RepoPulse · Analizador de repositorios GitHub · Miguel Pinedo', metaDescription: 'Aplicación React + TypeScript para analizar la salud real de repositorios GitHub: 5 pilares matemáticos, Bus Factor, comparador de organizaciones y simulador What-If.' },
  },
  {
    _id: 'project-fluidlab', orderRank: 17, title: 'FluidLab 3D', slug: 'fluidlab-3d',
    subtitle: 'Simulador neumático e hidráulico 2D/3D · TypeScript y Tauri', category: 'aplicación', customLabel: '',
    mainImage: '/assets/fluidlab-3d-preview.svg',
    mainImageAlt: 'FluidLab 3D: esquema neumático 2D con válvula 5/2 ISO 1219 y vista 3D interna del cilindro en funcionamiento',
    description: 'Simulador interactivo de circuitos neumáticos, electroneumáticos e hidráulicos con editor libre de símbolos ISO 1219 / IEC 60617 y vista 3D interna animada de cada componente. Permite configurar válvulas de vías (3/2, 4/2, 5/2, 5/3), cilindros con perfiles de fuerza variable, exportar esquemas a PDF/SVG y compilar un instalador de escritorio para Windows con Tauri en GitHub Actions, respaldado por tests unitarios (Vitest) y E2E (Playwright).',
    tags: ['TypeScript', 'Three.js', 'React', 'Tauri', 'Playwright'],
    stats: [{ value: '2D+3D', label: 'vista interna' }, { value: 'ISO/IEC', label: 'símbolos' }, { value: 'Tauri', label: 'web + Windows' }],
    year: null, featured: false,
    externalLinks: [
      { kind: 'demo', label: 'demo', url: 'https://appvik.vercel.app/' },
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/appvik' },
    ],
    seo: { metaTitle: 'FluidLab 3D · Simulador neumático e hidráulico · Miguel Pinedo', metaDescription: 'Simulador 2D y 3D de circuitos neumáticos, electroneumáticos e hidráulicos con símbolos ISO 1219 / IEC 60617, exportación PDF/SVG, Tauri para Windows y tests Playwright.' },
  },
  {
    _id: 'project-soundforge', orderRank: 18, title: 'SoundForge', slug: 'soundforge-audio',
    subtitle: 'Separador de pistas con IA e identificador musical · Python', category: 'aplicación', customLabel: '',
    mainImage: '/assets/soundforge-preview.svg',
    mainImageAlt: 'Interfaz de SoundForge: mezclador sincronizado de 6 pistas FLAC con formas de onda, espectro en directo e identificador Shazam',
    description: 'Aplicación web local en Python para procesar audio con inteligencia artificial: separa canciones en 2 pistas FLAC (voz e instrumental con BS-Roformer) o 6 pistas multipista (voz, batería, bajo, guitarra, piano y otros con Demucs v4) con aceleración GPU NVIDIA CUDA 4–5× más rápida. Incluye mezclador sincronizado con formas de onda, espectro en directo, silenciar/solo, descarga en ZIP para DAW, streaming con seeking y reconocimiento musical con Shazam.',
    tags: ['Python', 'PyTorch', 'FFmpeg', 'JavaScript', 'Audio AI'],
    stats: [{ value: '6', label: 'pistas FLAC' }, { value: '4–5×', label: 'GPU CUDA' }, { value: 'Shazam', label: 'identificador' }],
    year: null, featured: false,
    externalLinks: [
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/app-de-separacion-pistas-y-saber-cancion' },
    ],
    seo: { metaTitle: 'SoundForge · Separador de pistas IA e identificador · Miguel Pinedo', metaDescription: 'Aplicación web local en Python con PyTorch CUDA, BS-Roformer, Demucs v4 y Shazam para separar audio en hasta 6 pistas FLAC con mezclador sincronizado.' },
  },
  {
    _id: 'project-lavanderia', orderRank: 20, title: 'Lavandería Miguel', slug: 'lavanderia-miguel', subtitle: '', category: 'web', customLabel: '',
    mainImage: '/assets/lavanderia-miguel-preview-rework.jpg', mainImageAlt: 'Nueva portada del proyecto Lavandería Miguel - Rayo Washing',
    description: 'Sitio web para una lavandería de autoservicio, enfocado en presentar servicios, ubicación, contacto y una imagen profesional para un negocio local.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'], stats: [], year: null, featured: false,
    externalLinks: [
      { kind: 'demo', label: 'demo', url: 'https://lavanderia-miguel.vercel.app/' },
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/lavanderia-miguel' },
    ], seo: { metaTitle: 'Lavandería Miguel · Miguel Pinedo', metaDescription: 'Sitio web profesional para una lavandería de autoservicio: servicios, ubicación y contacto desplegado en Vercel.' },
  },
  {
    _id: 'project-raul', orderRank: 30, title: 'Portafolio Raúl', slug: 'portafolio-raul', subtitle: '', category: 'web', customLabel: '',
    mainImage: '/assets/portafolio-raul-preview.png', mainImageAlt: 'Vista previa del proyecto Portafolio Raúl',
    description: 'Portafolio audiovisual para el filmmaker Raúl García: perfil, proyectos, equipo y contacto en una página profesional desplegada en Vercel.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Portfolio'], stats: [], year: null, featured: false,
    externalLinks: [
      { kind: 'demo', label: 'demo', url: 'https://portafolio-raul-sigma.vercel.app/' },
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/portafolio-raul' },
    ], seo: { metaTitle: 'Portafolio Raúl · Miguel Pinedo', metaDescription: 'Portafolio audiovisual para el filmmaker Raúl García: perfil, proyectos, equipo técnico y contacto en una web moderna.' },
  },
  {
    _id: 'project-videoballs', orderRank: 40, title: 'VideoBalls Analytics', slug: 'videoballs-analytics', subtitle: '', category: 'aplicación', customLabel: '',
    mainImage: '/assets/videoballs-preview.png', mainImageAlt: 'Vista previa del proyecto VideoBalls Analytics',
    description: 'Proyecto web de analítica para visualizar información, estadísticas y datos relacionados con VideoBalls en una interfaz clara, desplegada en Vercel.',
    tags: ['Analytics', 'Web', 'JavaScript', 'Vercel'], stats: [], year: null, featured: false,
    externalLinks: [
      { kind: 'demo', label: 'demo', url: 'https://videoballs-analyticsraulmiguel2.vercel.app/' },
      { kind: 'repository', label: 'código', url: 'https://github.com/Mpinedo04/videoballs-analytics' },
    ], seo: { metaTitle: 'VideoBalls Analytics · Miguel Pinedo', metaDescription: 'Aplicación web de analítica para visualizar estadísticas y datos de VideoBalls en una interfaz clara desplegada en Vercel.' },
  },
];

export const projects = projectContent;

export const contactContent = {
  sectionLabel: '// 04 - contacto', title: 'Hablemos',
  subtitle: 'Si buscas a alguien para tu equipo de ciberseguridad o sistemas, o quieres comentarme un proyecto, escríbeme y te respondo pronto.',
  // ID del formulario en formspree.io (lo que va después de /f/). Vacío: no se muestra el formulario.
  formspreeId: '',
  links: [
    { label: 'mpinedofaci@gmail.com', url: 'mailto:mpinedofaci@gmail.com?subject=Contacto%20desde%20tu%20portafolio', iconKey: 'mail' },
    { label: 'github', url: 'https://github.com/Mpinedo04', iconKey: 'github' },
  ],
  seo: { metaTitle: 'Contacto - Miguel Pinedo', metaDescription: 'Contacta con Miguel Pinedo: técnico en ciberseguridad y sistemas que busca su primer puesto en un SOC o en administración de sistemas.' },
};
