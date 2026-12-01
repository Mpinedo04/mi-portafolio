import { getContent } from '@/data/content';
import CertItem from '@/components/CertItem';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { studiesContent } = getContent(lang);
  return pageMetadata({ title: studiesContent.seo.metaTitle, description: studiesContent.seo.metaDescription, path: '/estudios', lang });
}

export default async function StudiesPage({ params }) {
  const { lang } = await params;
  const { studiesContent } = getContent(lang);
  const certifications = [...(studiesContent.certifications || [])].sort((a, b) => (a.orderRank || 0) - (b.orderRank || 0));
  return <main id="main-content" className="page-main">
    <section id="estudios" className={`page-section ${styles.section}`}>
      <p className="section-label">{studiesContent.sectionLabel}</p>
      <h1 className="page-title">{studiesContent.title}</h1>
      <ul className={styles.list}>{certifications.map((item) => <CertItem item={item} key={item.name}/>)}</ul>
    </section>
  </main>;
}
