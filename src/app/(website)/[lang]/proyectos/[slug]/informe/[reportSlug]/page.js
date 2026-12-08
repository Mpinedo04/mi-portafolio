import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getContent } from '@/data/content';
import { reports as localReports } from '@/data/reports';
import { localePath, locales } from '@/i18n/config';
import { t } from '@/i18n/ui';
import { extractReportMeta } from '@/lib/reportUtils';
import { EvidenceLightboxProvider } from '@/components/EvidenceLightbox';
import PortableTextRenderer from '@/components/PortableTextRenderer';
import PrintButton from '@/components/PrintButton';
import ReportToc from '@/components/ReportToc';
import ArrowIcon from '@/components/ArrowIcon';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

const stripArrow = (label = '') => label.replace(/^\s*[←→↗↓]\s*|\s*[←→↗↓]\s*$/gu, '');

export function generateStaticParams() {
  return locales.flatMap((lang) => localReports.map((report) => ({
    lang,
    slug: report.projectSlug,
    reportSlug: report.slug,
  })));
}

const findReport = (slug, reportSlug) => localReports.find((item) => item.projectSlug === slug && item.slug === reportSlug) || null;

export async function generateMetadata({ params }) {
  const { lang, slug, reportSlug } = await params;
  const report = findReport(slug, reportSlug);
  if (!report) return { title: t(lang).report.notFound };
  return pageMetadata({ title: report.seo?.metaTitle || `${report.title} · Miguel Pinedo`, description: report.seo?.metaDescription, path: `/proyectos/${slug}/informe/${reportSlug}`, lang });
}

// Los informes solo existen en español; en inglés y catalán se muestran con un aviso.
export default async function ReportPage({ params }) {
  const { lang, slug, reportSlug } = await params;
  const ui = t(lang).report;
  const report = findReport(slug, reportSlug);
  if (!report) notFound();
  const projectSlug = report.project?.slug || slug;
  const project = getContent(lang).projectsWithReports.find((item) => item.slug === projectSlug);
  const projectTitle = project?.title || report.project?.title || projectSlug;
  const siblingReports = project?.reports || [];
  const single = siblingReports.length <= 1;
  const currentIndex = siblingReports.findIndex((item) => item.slug === reportSlug);
  const prevReport = currentIndex > 0 ? siblingReports[currentIndex - 1] : null;
  const nextReport = currentIndex >= 0 && currentIndex < siblingReports.length - 1 ? siblingReports[currentIndex + 1] : null;
  const backHref = single ? `/proyectos/${projectSlug}` : `/proyectos/${projectSlug}/informe`;

  const { headings, headingIds, images, readingMinutes } = extractReportMeta(report.body);

  return <main id="main-content" className={`page-main ${styles.main}`}>
    <EvidenceLightboxProvider images={images} lang={lang}>
      <div className={`${styles.shell} ${headings.length >= 2 ? styles.withSidebar : ''}`}>
        <article className={styles.article} lang="es">
          <p className="section-label" lang={lang}>{ui.label}{projectTitle}</p>
          {ui.spanishOnly && <p className={styles.notice} lang={lang}>{ui.spanishOnly}</p>}
          <h1 className={styles.title}>{report.title}</h1>
          <div className={styles.metaBar} lang={lang}>
            <span className={styles.metaChip}>{ui.readTime(readingMinutes)}</span>
            {headings.length > 0 && <span className={styles.metaChip}>{ui.sectionsCount(headings.length)}</span>}
          </div>
          <nav className={styles.breadcrumbs} aria-label={ui.breadcrumbs} lang={lang}>
            <Link href={localePath(lang, '/proyectos')}>{ui.projects}</Link><span>/</span>
            <Link href={localePath(lang, `/proyectos/${projectSlug}`)}>{projectTitle}</Link>
            {!single && <><span>/</span><Link href={localePath(lang, `/proyectos/${projectSlug}/informe`)}>{ui.reports}</Link></>}
            <PrintButton className={styles.print} label={ui.print}/>
          </nav>

          {headings.length >= 2 && <div className={styles.mobileTocSlot} lang={lang}>
            <ReportToc headings={headings} title={ui.tocTitle} ariaLabel={ui.tocAria}/>
          </div>}

          <PortableTextRenderer value={report.body} lang={lang} headingIds={headingIds}/>

          {(prevReport || nextReport) && <nav className={styles.pager} aria-label={ui.reports} lang={lang} data-no-print>
            {prevReport ? <Link className={styles.pagerLink} href={localePath(lang, `/proyectos/${projectSlug}/informe/${prevReport.slug}`)}>
              <span className={styles.pagerLabel}><ArrowIcon direction="left" size={12}/><span>{stripArrow(ui.prevReport)}</span></span>
              <strong>{prevReport.title}</strong>
            </Link> : <span/>}
            {nextReport && <Link className={`${styles.pagerLink} ${styles.pagerNext}`} href={localePath(lang, `/proyectos/${projectSlug}/informe/${nextReport.slug}`)}>
              <span className={`${styles.pagerLabel} ${styles.pagerLabelNext}`}><span>{stripArrow(ui.nextReport)}</span><ArrowIcon direction="right" size={12}/></span>
              <strong>{nextReport.title}</strong>
            </Link>}
          </nav>}

          <div className={styles.back} lang={lang}><Link className="btn-ghost" href={localePath(lang, backHref)}><ArrowIcon direction="left" size={14}/><span>{stripArrow(single ? ui.back : ui.backToList)}</span></Link></div>
        </article>

        {headings.length >= 2 && <div className={styles.desktopTocSlot} lang={lang}>
          <ReportToc headings={headings} title={ui.tocTitle} ariaLabel={ui.tocAria}/>
        </div>}
      </div>
    </EvidenceLightboxProvider>
  </main>;
}
