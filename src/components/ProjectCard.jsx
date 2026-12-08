import Image from 'next/image';
import Link from 'next/link';
import { caseStudyPath } from '@/data/reports';
import { localePath } from '@/i18n/config';
import { t } from '@/i18n/ui';
import ArrowIcon from './ArrowIcon';
import styles from './ProjectCard.module.css';

const isExternal = (url) => /^https?:\/\//.test(url);
const isSvg = (url) => /\.svg(\?|$)/i.test(url || '');
const stripArrow = (label = '') => label.replace(/\s*[→↗←↓]\s*$/u, '');

/*
 * Tarjeta de proyecto.
 * Toda la tarjeta es clicable mediante un único enlace principal (el del título),
 * que se estira sobre la tarjeta con ::after. Los demás enlaces (demo, código,
 * descargas) quedan por encima y funcionan por separado.
 */
export default function ProjectCard({ project, index = 0, headingLevel = 'h2', lang = 'es' }) {
  const ui = t(lang).card;
  const Heading = headingLevel;
  const mainImage = typeof project.mainImage === 'string' ? project.mainImage : '';
  const mainAlt = project.mainImageAlt || project.title;
  const projectSlug = project.slug || '';
  const links = (project.externalLinks || []).filter((link) => link?.url);
  const demo = links.find((link) => link.kind === 'demo');
  const repository = links.find((link) => link.kind === 'repository');
  const others = links.filter((link) => link !== demo && link !== repository);
  const casePath = caseStudyPath(project);
  const reportHref = casePath ? localePath(lang, casePath) : null;
  const detailHref = projectSlug ? localePath(lang, `/proyectos/${projectSlug}`) : null;

  // Destino principal: el caso de estudio si existe; si no, la ficha del proyecto o la demo.
  const primary = reportHref
    ? { href: reportHref, label: ui.caseStudy, external: false }
    : detailHref
      ? { href: detailHref, label: ui.details, external: false }
      : demo
        ? { href: demo.url, label: ui.viewDemo, external: isExternal(demo.url), sr: ui.opensDemo }
        : repository
          ? { href: repository.url, label: ui.viewCode, external: isExternal(repository.url), sr: ui.opensCode }
          : null;

  const title = primary
    ? primary.external
      ? <a className={styles.primary} href={primary.href} target="_blank" rel="noopener noreferrer">{project.title}<span className="sr-only"> {primary.sr}</span></a>
      : <Link className={styles.primary} href={primary.href}>{project.title}</Link>
    : project.title;

  return <article className={`project-card ${styles.card} ${project.featured ? styles.featured : ''} ${primary ? styles.clickable : ''}`}>
    {mainImage && <div className={styles.media}>
      <Image
        className={styles.preview}
        src={mainImage}
        alt={mainAlt}
        width={1000}
        height={640}
        sizes="(max-width: 768px) 100vw, 58vw"
        priority={Boolean(project.featured)}
        unoptimized={isSvg(mainImage)}
      />
      {primary && <span className={styles.badge} aria-hidden="true">
        <span>{primary.label}</span>
        <ArrowIcon direction={primary.external ? 'upRight' : 'right'} size={12}/>
      </span>}
    </div>}
    <div className={styles.body}>
      <p className="project-num">[ {project.customLabel || String(index + 1).padStart(3, '0')} ]</p>
      <Heading className={styles.title}>{title}</Heading>
      {project.subtitle && <p className={styles.subtitle}>{project.subtitle}</p>}
      <p className={styles.desc}>{project.description}</p>
      {project.stats?.length > 0 && <div className={styles.stats} aria-label={`${ui.results} ${project.title}`}>{project.stats.map((stat) => <span key={`${stat.value}-${stat.label}`}><strong>{stat.value}</strong> {stat.label}</span>)}</div>}
      {project.tags?.length > 0 && <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>}
      <div className={styles.links}>
        {reportHref && <Link className={styles.link} href={reportHref}><span>{ui.caseStudy}</span><ArrowIcon direction="right" size={13}/></Link>}
        {!reportHref && detailHref && <Link className={styles.link} href={detailHref}><span>{ui.details}</span><ArrowIcon direction="right" size={13}/></Link>}
        {demo && <a className={styles.link} href={demo.url} target={isExternal(demo.url) ? '_blank' : undefined} rel={isExternal(demo.url) ? 'noopener noreferrer' : undefined}><span>{demo.label || ui.demo}</span><ArrowIcon direction="upRight" size={13}/></a>}
        {repository && <a className={styles.link} href={repository.url} target="_blank" rel="noopener noreferrer"><span>{repository.label || ui.code}</span><ArrowIcon direction="upRight" size={13}/></a>}
        {others.map((link) => <a className={styles.link} href={link.url} target={isExternal(link.url) ? '_blank' : undefined} rel={isExternal(link.url) ? 'noopener noreferrer' : undefined} download={link.kind === 'download' || undefined} key={`${link.kind}-${link.url}`}><span>{stripArrow(link.label)}</span>{link.kind === 'download' && <ArrowIcon direction="down" size={13}/>}</a>)}
      </div>
    </div>
  </article>;
}
