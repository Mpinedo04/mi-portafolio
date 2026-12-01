import Link from 'next/link';
import { getContent } from '@/data/content';
import { localePath } from '@/i18n/config';
import { t } from '@/i18n/ui';
import Hero from '@/components/Hero';
import FeaturedProject from '@/components/FeaturedProject';
import StatsStrip from '@/components/StatsStrip';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { homeContent } = getContent(lang);
  return pageMetadata({ title: homeContent.seo.metaTitle, description: homeContent.seo.metaDescription, path: '/', lang });
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  const { homeContent, projectsWithReports, contactContent, siteSettings } = getContent(lang);
  const ui = t(lang);
  const terminalProjects = projectsWithReports.map((project) => ({ title: project.title, slug: project.slug }));
  return <main id="main-content" className={styles.main}>
    <Hero content={homeContent} projects={terminalProjects} contact={{ links: contactContent.links || [] }} cvUrl={siteSettings.cvUrl}/>
    <StatsStrip items={homeContent.stats} lang={lang} label={ui.home.statsLabel}/>
    <FeaturedProject projects={projectsWithReports} lang={lang}/>
    <section className={styles.intro}>
      <div className={styles.introInner}>
        <p className="section-label">{ui.home.profileLabel}</p>
        <h2>{homeContent.introTitle}</h2>
        <p className={styles.copy}>{homeContent.introBody}</p>
        <Link className={styles.more} href={localePath(lang, '/sobre-mi')}>{ui.home.seeProfile}</Link>
      </div>
    </section>
  </main>;
}
