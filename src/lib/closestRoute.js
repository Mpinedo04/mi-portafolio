import { projectsWithReports } from '@/data/reports';

// Rutas públicas (sin idioma) para sugerir la más parecida cuando alguien escribe mal una dirección.
const ROUTES = [
  '/',
  '/sobre-mi',
  '/proyectos',
  '/estudios',
  '/contacto',
  ...projectsWithReports.flatMap((project) => [
    `/proyectos/${project.slug}`,
    ...(project.reports?.length > 1 ? [`/proyectos/${project.slug}/informe`] : []),
    ...(project.reports || []).map((report) => `/proyectos/${project.slug}/informe/${report.slug}`),
  ]),
];

// Nombres en inglés o catalán de las secciones (los slugs de la web están en español).
const ALIASES = {
  about: '/sobre-mi', 'about-me': '/sobre-mi', aboutme: '/sobre-mi', 'sobre-mi': '/sobre-mi', perfil: '/sobre-mi', profile: '/sobre-mi',
  projects: '/proyectos', projectes: '/proyectos', work: '/proyectos', portfolio: '/proyectos',
  education: '/estudios', studies: '/estudios', estudis: '/estudios', formacio: '/estudios', formacion: '/estudios',
  contact: '/contacto', contacte: '/contacto', email: '/contacto', mail: '/contacto',
  wazuh: '/proyectos/laboratorio-soc-wazuh', soc: '/proyectos/laboratorio-soc-wazuh',
  siem: '/proyectos/minisoc-siem', minisoc: '/proyectos/minisoc-siem',
  cosmic: '/proyectos/temas-linux-cosmic', linux: '/proyectos/temas-linux-cosmic',
  stageplot: '/proyectos/stageplot-studio',
  repopulse: '/proyectos/analizador-repos', repos: '/proyectos/analizador-repos',
  fluidlab: '/proyectos/fluidlab-3d', appvik: '/proyectos/fluidlab-3d',
  soundforge: '/proyectos/soundforge-audio', audio: '/proyectos/soundforge-audio',
};

const distance = (a, b) => {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i += 1) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j += 1) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length];
};

const safeDecode = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const normalize = (value = '/') => safeDecode(String(value))
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/\/+$/, '') || '/';

export function closestRoute(path) {
  const target = normalize(path);
  const tailTarget = target.split('/').pop();
  if (ALIASES[tailTarget]) return ALIASES[tailTarget];
  let best = null;
  ROUTES.forEach((route) => {
    // Se compara la ruta entera y también solo el último tramo (/proyecto/wazuh → /proyectos/laboratorio-soc-wazuh).
    const whole = distance(target, route) / Math.max(target.length, route.length);
    const last = route.split('/').pop();
    const tail = last ? distance(tailTarget, last) / Math.max(tailTarget.length, last.length) : 1;
    const containsSlug = last && tailTarget.length > 3 && (last.includes(tailTarget) || tailTarget.includes(last)) ? 0.2 : 1;
    const score = Math.min(whole, tail, containsSlug);
    if (!best || score < best.score) best = { route, score };
  });
  return best && best.score <= 0.5 && best.route !== target ? best.route : null;
}
