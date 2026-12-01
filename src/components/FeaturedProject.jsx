import Image from 'next/image';
import Link from 'next/link';
import { caseStudyPath } from '@/data/reports';
import { localePath } from '@/i18n/config';
import { t } from '@/i18n/ui';
import styles from './FeaturedProject.module.css';

const isExternal = (url) => /^https?:\/\//.test(url);
const isSvg = (url) => /\.svg(\?|$)/i.test(url || '');
const imageOf = (project) => (typeof project.mainImage === 'string' ? project.mainImage : '');

/* Portada: proyecto principal con sus cifras e informes, y el resto en una fila compacta. */
export default function FeaturedProject({ projects = [], lang = 'es' }) {
  const ui = t(lang).featured;
  const local = (path) => localePath(lang, path);
  const ordered = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || (a.orderRank || 0) - (b.orderRank || 0));
  const [featured, ...rest] = ordered;
  if (!featured) return null;

  const slug = featured.slug || '';
  const caseStudy = local(caseStudyPath(featured) || `/proyectos/${slug}`);
  const downloads = (featured.externalLinks || []).filter((link) => link.kind === 'download');
  const image = imageOf(featured);

  return <section className={styles.section} aria-labelledby="destacado-titulo">
    <div className={styles.head}>
      <p className="section-label">{ui.label}</p>
      <Link className={styles.all} href={local('/proyectos')}>{ui.all}</Link>
    </div>

    <article className={`spotlight-card ${styles.feature}`}>
      {image && <Link href={caseStudy} className={styles.media} tabIndex={-1} aria-hidden="true">
        <Image src={image} alt="" width={1600} height={1000} sizes="(max-width: 900px) 100vw, 58vw" priority unoptimized={isSvg(image)}/>
        <span className={styles.mediaHint}>{ui.openCase}</span>
      </Link>}

      <div className={styles.body}>
        {featured.customLabel && <p className="project-num">[ {featured.customLabel} ]</p>}
        <h2 id="destacado-titulo" className={styles.title}><Link href={caseStudy}>{featured.title}</Link></h2>
        <p className={styles.description}>{featured.description}</p>

        {featured.stats?.length > 0 && <dl className={styles.stats}>
          {featured.stats.map((stat) => <div key={`${stat.value}-${stat.label}`}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>)}
        </dl>}

        {featured.reports?.length > 0 && <div className={styles.reports}>
          <p className={styles.reportsLabel}>{ui.reports}</p>
          <ul>
            {featured.reports.map((report, index) => <li key={report._id || report.slug}>
              <Link href={local(`/proyectos/${slug}/informe/${report.slug}`)}>
                <span className={styles.reportIndex} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className={styles.reportName}>{report.title}</span>
                <span className={styles.reportArrow} aria-hidden="true">→</span>
              </Link>
            </li>)}
          </ul>
        </div>}

        {featured.tags?.length > 0 && <div className="tag-list">{featured.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>}

        <div className={styles.actions}>
          <Link className="btn-primary" href={caseStudy}>{ui.viewCase}</Link>
          {downloads.map((link) => <a className="btn-ghost" key={link.url} href={link.url} download>{link.label}</a>)}
        </div>
      </div>
    </article>

    {rest.length > 0 && <div className={styles.others}>
      <div className={styles.othersHead}>
        <p className={styles.othersLabel}>{ui.alsoBuilt}</p>
        <span className={styles.othersRule} aria-hidden="true"/>
      </div>
      <ul>
        {rest.slice(0, 6).map((project) => {
          const demo = (project.externalLinks || []).find((link) => link.kind === 'demo');
          const demoUrl = demo?.url || '';
          const thumb = imageOf(project);
          const ownCase = caseStudyPath(project);
          const projectSlug = project.slug || '';
          const href = ownCase ? local(ownCase) : (projectSlug ? local(`/proyectos/${projectSlug}`) : demoUrl);
          const external = isExternal(href);
          const inner = <>
            {thumb && <div className={styles.otherMedia}>
              <Image src={thumb} alt="" width={480} height={300} sizes="(max-width: 900px) 100vw, 30vw" unoptimized={isSvg(thumb)}/>
              <span className={styles.otherCat}>{project.category || ui.project}</span>
            </div>}
            <div className={styles.otherFoot}>
              <span className={styles.otherTitle}>{project.title}</span>
              <span className={styles.otherArrow} aria-hidden="true">{external ? '↗' : '→'}</span>
            </div>
            {external && <span className="sr-only"> {ui.newTab}</span>}
          </>;
          return <li key={project._id || projectSlug}>
            {external
              ? <a href={href} target="_blank" rel="noopener noreferrer" className={`spotlight-card ${styles.other}`}>{inner}</a>
              : <Link href={href} className={`spotlight-card ${styles.other}`}>{inner}</Link>}
          </li>;
        })}
      </ul>
    </div>}
  </section>;
}
