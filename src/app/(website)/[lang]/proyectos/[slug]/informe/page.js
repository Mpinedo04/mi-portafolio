import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/data/content';
import { projectsWithReports } from '@/data/reports';
import { localePath, locales } from '@/i18n/config';
import { t } from '@/i18n/ui';
import { pageMetadata } from '@/lib/seo';
import ArrowIcon from '@/components/ArrowIcon';
import styles from './page.module.css';

const stripArrow = (label = '') => label.replace(/^\s*[←→↗↓]\s*|\s*[←→↗↓]\s*$/gu, '');

export function generateStaticParams() {
  return locales.flatMap((lang) => projectsWithReports
    .filter((project) => project.reports?.length)
    .map((project) => ({ lang, slug: project.slug })));
}

const findProject = (lang, slug) => getContent(lang).projectsWithReports.find((item) => item.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const ui = t(lang).reportsIndex;
  const project = findProject(lang, slug);
  if (!project) return { title: ui.notFound };
  return pageMetadata({ title: ui.metaTitle(project.title), description: ui.metaDescription(project.title), path: `/proyectos/${slug}/informe`, lang });
}

export default async function ProjectReportsPage({ params }) {
  const { lang, slug } = await params;
  const ui = t(lang).reportsIndex;
  const project = findProject(lang, slug);
  if (!project) notFound();
  const reports = project.reports || [];
  return <main id="main-content" className="page-main">
    <section className={`page-section ${styles.section}`}>
      <p className="section-label">{ui.label}</p>
      <h1 className="page-title">{ui.title}</h1>
      <p className={styles.intro}>{ui.intro(project.title)}</p>
      {reports.length ? <div className={styles.list}>{reports.map((report, index) => <Link className={styles.report} href={localePath(lang, `/proyectos/${slug}/informe/${report.slug}`)} key={report._id || report.slug}>
        <span className={styles.number}>{String(index + 1).padStart(2, '0')}</span>
        <span className={styles.text}><strong>{report.title}</strong><small>{report.seo?.metaDescription || ui.open}</small></span>
        <span className={styles.arrow} aria-hidden="true"><ArrowIcon direction="right" size={15}/></span>
      </Link>)}</div> : <p className={styles.empty}>{ui.empty}</p>}
      <Link className="btn-ghost" href={localePath(lang, `/proyectos/${slug}`)}><ArrowIcon direction="left" size={14}/><span>{stripArrow(ui.back)}</span></Link>
    </section>
  </main>;
}
