import { getContent } from '@/data/content';
import { t } from '@/i18n/ui';
import ProjectsExplorer from '@/components/ProjectsExplorer';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const ui = t(lang);
  return pageMetadata({ title: ui.projects.metaTitle, description: ui.projects.metaDescription, path: '/proyectos', lang });
}

export default async function ProjectsPage({ params }) {
  const { lang } = await params;
  const ui = t(lang);
  const items = getContent(lang).projectsWithReports;
  const ordered = [...items].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (a.orderRank || 0) - (b.orderRank || 0));
  return <main id="main-content" className="page-main">
    <section id="proyectos" className={`page-section ${styles.section}`}>
      <p className="section-label">{ui.projects.label}</p>
      <h1 className="page-title">{ui.projects.title}</h1>
      <ProjectsExplorer projects={ordered} lang={lang}/>
    </section>
  </main>;
}
