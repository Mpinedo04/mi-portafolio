import Link from 'next/link';
import { Analytics } from '@vercel/analytics/next';
import { contactContent, siteSettings } from '@/data/portfolio';
import { caseStudyPath, projectsWithReports } from '@/data/reports';
import { t } from '@/i18n/ui';
import { fontVariables } from '@/lib/fonts';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import RouteTrace from '@/components/RouteTrace';
import ParticleBackground from '@/components/ParticleBackground';
import ScrollProgress from '@/components/ScrollProgress';
import CommandPalette from '@/components/CommandPalette';
import ArrowIcon from '@/components/ArrowIcon';
import styles from './(website)/[lang]/not-found.module.css';
import './(website)/globals.css';
import './(website)/effects.css';
import globalStyles from './global-not-found.module.css';

const defaultUi = t('es');
const ui = defaultUi.notFound;
const paletteProjects = projectsWithReports.map((project) => ({
  title: project.title,
  slug: project.slug,
  tags: project.tags || [],
  casePath: caseStudyPath(project),
}));
const withSubject = (url, subject) => (url && url.startsWith('mailto:') ? `${url.split('?')[0]}?subject=${encodeURIComponent(subject)}` : url);
const rawEmail = contactContent.links?.find((item) => item.iconKey === 'mail')?.url || null;
const email = rawEmail ? withSubject(rawEmail, defaultUi.form.subject) : null;

// Rutas que no existen en ningún idioma: se muestran en español, que es el idioma por defecto.
export const metadata = {
  title: '404 · Página no encontrada - Miguel Pinedo',
  description: ui.description,
  icons: { icon: '/assets/favicon.svg' },
};

export default function GlobalNotFound() {
  return <html lang="es" className={fontVariables} data-scroll-behavior="smooth">
    <body>
      <div className={globalStyles.root}>
        <ParticleBackground/><ScrollProgress/>
        <PageTransition>
          <Header settings={siteSettings} lang="es"/>
          <main id="main-content" className={styles.wrap}>
            <section className={styles.section}>
              <p className="section-label" data-no-reveal>{ui.label}</p>
              <h1 className={styles.code} data-no-reveal>4<span>0</span>4</h1>
              <p className={styles.description}>{ui.description}</p>
              <RouteTrace lang="es"/>
              <Link className="btn-primary" href="/"><span>{ui.back}</span><ArrowIcon direction="right" size={14}/></Link>
            </section>
          </main>
          <Footer settings={siteSettings} lang="es"/>
        </PageTransition>
        <CommandPalette lang="es" projects={paletteProjects} cvUrl={siteSettings.cvUrl} email={email}/>
        <Analytics/>
      </div>
    </body>
  </html>;
}
