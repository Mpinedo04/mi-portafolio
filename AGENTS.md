# AGENTS.md · Mapa rápido de `mi-portafolio`

Portafolio personal de Miguel Pinedo (Next.js 16 App Router + React 19 + CSS Modules + Vitest). Todo el contenido vive en Git (sin CMS externo) y se precompila como SSG en 3 idiomas (`es`, `en`, `ca`).

## Comandos

- `npm run lint` — ESLint 9 (`eslint-config-next` 16, incluye `react-hooks/set-state-in-effect`).
- `npm test` — Vitest (`src/**/*.test.js`, ~0,3 s).
- `npm run build` — Build de producción Turbopack (71 rutas SSG, ~0,5 s).
- `npm run dev` — Servidor local de desarrollo.

## Dónde tocar cada cosa (ir directo sin explorar)

- **Contenido principal (ES), proyectos, experiencia, estudios, contacto y ruta del CV:** `src/data/portfolio.js`
- **Traducciones de contenido (solo overrides sobre `portfolio.js`):** `src/data/content/en.js` y `src/data/content/ca.js` (fusionadas en `src/data/content/index.js`).
- **Textos de interfaz (botones, etiquetas, navegación, paleta, visor, 404):** `src/i18n/ui.js`.
- **CV y archivos públicos:** `public/assets/CV_Miguel_Pinedo_moderno.pdf`, SVGs/capturas en `public/assets/`, reglas XML en `public/config/`, seguridad en `public/.well-known/security.txt`.
- **Informes técnicos (solo en español, formato Portable Text JSON):** `src/data/reports/*.json` + índice `src/data/reports.js` + renderizador `src/components/PortableTextRenderer.jsx`. **No leer los `.json` de `src/data/reports/` (~232 KB) salvo que la tarea edite un informe.**
- **Páginas (todas bajo `src/app/(website)/[lang]/`):**
  - Portada: `page.js` (`Hero`, `StatsStrip`, `FeaturedProject`)
  - Sobre mí: `sobre-mi/page.js` (`ExperienceTimeline`, `OpsConsole`, `CapabilityCard`)
  - Proyectos y explorador: `proyectos/page.js` (`ProjectsExplorer`, `ProjectCard`)
  - Ficha de proyecto: `proyectos/[slug]/page.js` (`EvidenceLightbox`)
  - Índice e informe: `proyectos/[slug]/informe/page.js` y `[reportSlug]/page.js` (`ReportToc`, `PortableTextRenderer`, `CodeBlock`)
  - Estudios / Contacto / 404: `estudios/page.js`, `contacto/page.js`, `not-found.js`, `src/app/global-not-found.js`
- **Layout global, estilos y SEO:** `src/app/(website)/[lang]/layout.js`, `src/app/(website)/globals.css` (tokens `--bg`, `--accent`, `--accent-strong`, `--surface`, `--rail`), `src/app/(website)/effects.css`, `src/lib/seo.js`, `src/app/og-image.png/route.jsx`, `src/app/sitemap.js`, `src/proxy.js`, `next.config.mjs`.
- **Componentes globales:** `Header`, `Footer`, `CommandPalette`, `PageTransition`, `PageEffects`, `ScrollProgress`, `SideScrollRail`, `ParticleBackground`, `ArrowIcon`.
- **Terminal interactiva y físicas del Hero (archivos grandes ~134 KB; abrir solo si se toca el hero):** `src/components/Hero.jsx`, `src/components/hero/commands.js`, `src/components/hero/fieldEngine.js`, `src/components/hero/defendGame.js`.

## Reglas e invariantes a respetar

1. **Rutas e idiomas:** español (`es`) es el idioma por defecto sin prefijo (`/proyectos`); `/es/*` redirige 308 a `/*` en `src/proxy.js`; inglés (`/en/*`) y catalán (`/ca/*`) llevan prefijo. Usar siempre `localePath(lang, path)` de `src/i18n/config.js` en enlaces internos.
2. **Paridad i18n e iconos:** mantener las mismas claves en `es`/`en`/`ca` dentro de `src/i18n/ui.js` (lo valida `src/data/content/index.test.js`). No incrustar flechas Unicode (`→ ← ↗ ↓`) en etiquetas de botones; usar `<ArrowIcon />`.
3. **Estilos:** poner estilos de componente en su `*.module.css` correspondiente reutilizando las variables de `globals.css`. Respetar `@media (prefers-reduced-motion: reduce)` y el breakpoint de cabecera de 2 filas en `max-width: 1120px`.
4. **React / ESLint 9:** evitar `setState` síncrono dentro de `useEffect` (`react-hooks/set-state-in-effect`).
5. **Mini-CTF y contacto:** no romper las 3 flags (`FLAG{base64_is_not_encryption}` en `commands.js`, `FLAG{the_console_talks}` en `PageEffects.jsx`, `FLAG{rfc9116_security_txt}` en `public/.well-known/security.txt`). Contacto actual: `mpinedofaci@gmail.com` · URL: `portafolio-miguel-pinedo.vercel.app`.
6. **Validación mínima antes de cerrar cambios:** ejecutar `npm run lint` y `npm test` (y `npm run build` si cambian rutas, metadatos o estructura).
