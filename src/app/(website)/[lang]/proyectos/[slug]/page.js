import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/data/content';
import { caseStudyPath, projectsWithReports } from '@/data/reports';
import { localePath, locales } from '@/i18n/config';
import { t } from '@/i18n/ui';
import { EvidenceLightboxProvider, LightboxImage } from '@/components/EvidenceLightbox';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export function generateStaticParams() {
  return locales.flatMap((lang) => projectsWithReports.map((project) => ({ lang, slug: project.slug })));
}

const isExternal = (url) => /^https?:\/\//.test(url);
const findProject = (lang, slug) => getContent(lang).projectsWithReports.find((item) => item.slug === slug) || null;

export async function generateMetadata({ params }) {
  const { lang, slug } = await params;
  const project = findProject(lang, slug);
  if (!project) return { title: t(lang).project.notFound };
  return pageMetadata({ title: project.seo?.metaTitle || `${project.title} · Miguel Pinedo`, description: project.seo?.metaDescription || project.description, path: `/proyectos/${slug}`, lang });
}

export default async function ProjectPage({ params }) {
  const { lang, slug } = await params;
  const ui = t(lang);
  const pUi = ui.project;
  const allProjects = getContent(lang).projectsWithReports;
  const project = allProjects.find((item) => item.slug === slug);
  if (!project) notFound();

  const ordered = [...allProjects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (a.orderRank || 0) - (b.orderRank || 0));
  const currentIndex = ordered.findIndex((item) => item.slug === slug);
  const prevProject = currentIndex > 0 ? ordered[currentIndex - 1] : null;
  const nextProject = currentIndex >= 0 && currentIndex < ordered.length - 1 ? ordered[currentIndex + 1] : null;

  const mainImage = typeof project.mainImage === 'string' ? project.mainImage : '';
  const mainAlt = project.mainImageAlt || project.title;
  const casePath = caseStudyPath(project);
  const links = (project.externalLinks || []).filter((link) => link?.url);
  const demo = links.find((link) => link.kind === 'demo');
  const repository = links.find((link) => link.kind === 'repository');
  const downloads = links.filter((link) => link.kind === 'download');
  const otherLinks = links.filter((link) => link !== demo && link !== repository && link.kind !== 'download');
  const reports = project.reports || [];
  const lightboxImages = mainImage ? [{ src: mainImage, alt: mainAlt, caption: mainAlt }] : [];

  return <main id="main-content" className="page-main">
    <EvidenceLightboxProvider images={lightboxImages} lang={lang}>
      <section className={`page-section ${styles.section}`}>
        <div className={styles.eyebrowRow}>
          <p className="section-label">{pUi.label}</p>
          {project.category && <span className={styles.categoryBadge}>{project.category}</span>}
        </div>
        <h1 className={`page-title ${styles.title}`}>{project.title}</h1>
        {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
        <p className={styles.description}>{project.description}</p>

        <div className={styles.actions}>
          {casePath && <Link className="btn-primary" href={localePath(lang, casePath)}>{pUi.openCase}</Link>}
          {demo && <a className={casePath ? 'btn-ghost' : 'btn-primary'} href={demo.url} target={isExternal(demo.url) ? '_blank' : undefined} rel={isExternal(demo.url) ? 'noopener noreferrer' : undefined}>{pUi.openDemo}</a>}
          {repository && <a className={!casePath && !demo ? 'btn-primary' : 'btn-ghost'} href={repository.url} target="_blank" rel="noopener noreferrer">{pUi.openCode}</a>}
          {downloads.map((link) => <a className="btn-ghost" key={link.url} href={link.url} download>{link.label}</a>)}
          {otherLinks.map((link) => <a className="btn-ghost" key={link.url} href={link.url} target={isExternal(link.url) ? '_blank' : undefined} rel={isExternal(link.url) ? 'noopener noreferrer' : undefined}>{link.label} ↗</a>)}
        </div>

        {mainImage && <figure className={styles.heroMedia}>
          <LightboxImage src={mainImage} alt={mainAlt} caption={mainAlt} width={1400} height={860} priority zoomLabel={pUi.clickToZoom}/>
        </figure>}

        <div className={styles.metaGrid}>
          {project.stats?.length > 0 && <div className={styles.metaCard}>
            <p className={styles.metaHeading}>{ui.card.results} {project.title}</p>
            <dl className={styles.stats}>
              {project.stats.map((stat) => <div key={`${stat.value}-${stat.label}`}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>)}
            </dl>
          </div>}

          {project.tags?.length > 0 && <div className={styles.metaCard}>
            <p className={styles.metaHeading}>{pUi.stackTitle}</p>
            <div className={`tag-list ${styles.tags}`}>{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </div>}
        </div>

        {reports.length > 0 && <div className={styles.docsBlock}>
          <p className={styles.metaHeading}>{pUi.docsTitle}</p>
          <div className={styles.docsList}>
            {reports.map((report, index) => <Link
              key={report._id || report.slug}
              className={styles.docItem}
              href={localePath(lang, `/proyectos/${project.slug}/informe/${report.slug}`)}
            >
              <span className={styles.docIndex}>{String(index + 1).padStart(2, '0')}</span>
              <span className={styles.docText}>
                <strong>{report.title}</strong>
                {report.seo?.metaDescription && <small>{report.seo.metaDescription}</small>}
              </span>
              <span className={styles.docArrow} aria-hidden="true">→</span>
            </Link>)}
          </div>
        </div>}

        {(prevProject || nextProject) && <nav className={styles.pager} aria-label={ui.projects.title}>
          {prevProject ? <Link className={styles.pagerLink} href={localePath(lang, `/proyectos/${prevProject.slug}`)}>
            <span className={styles.pagerLabel}>{pUi.prevProject}</span>
            <strong>{prevProject.title}</strong>
          </Link> : <span/>}
          {nextProject && <Link className={`${styles.pagerLink} ${styles.pagerNext}`} href={localePath(lang, `/proyectos/${nextProject.slug}`)}>
            <span className={styles.pagerLabel}>{pUi.nextProject}</span>
            <strong>{nextProject.title}</strong>
          </Link>}
        </nav>}

        <div className={styles.backRow}>
          <Link className="btn-ghost" href={localePath(lang, '/proyectos')}>{pUi.back}</Link>
        </div>
      </section>
    </EvidenceLightboxProvider>
  </main>;
}
