import { getContent } from '@/data/content';
import { t } from '@/i18n/ui';
import CapabilityCard from '@/components/CapabilityCard';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import OpsConsole from '@/components/OpsConsole';
import styles from './page.module.css';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { aboutContent } = getContent(lang);
  return pageMetadata({ title: aboutContent.seo.metaTitle, description: aboutContent.seo.metaDescription, path: '/sobre-mi', lang });
}

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const { aboutContent, experienceContent, capabilities } = getContent(lang);
  const ui = t(lang);
  return <main id="main-content" className="page-main">
    <section id="sobre-mi" className={`page-section ${styles.profile}`}>
      <div className={styles.headerRow}>
        <div>
          <p className="section-label">{aboutContent.sectionLabel}</p>
          <h1 className="page-title">{aboutContent.sectionTitle}</h1>
        </div>
        <p className="availability-pill"><span className="availability-dot" aria-hidden="true"/>{ui.about.availability}</p>
      </div>
      <div className={styles.grid}>
        <div className={styles.bio}>{(aboutContent.bio || []).map((paragraph, index) => <p key={index}>{paragraph}</p>)}</div>
        <div className={styles.skillsGrid}>{(aboutContent.skills || []).map((skill) => <div className={styles.skillItem} key={skill.name}><span className={styles.skillName}>{skill.name}</span>{skill.detail}</div>)}</div>
      </div>
    </section>

    <section className={`page-section ${styles.experience}`}>
      <p className="section-label">{experienceContent.sectionLabel}</p>
      <h2>{experienceContent.title}</h2>
      <ExperienceTimeline items={experienceContent.items} others={experienceContent.others}/>
    </section>

    <section className={`page-section capabilities-section ${styles.capabilities}`}>
      <p className="section-label">{ui.about.capabilitiesLabel}</p>
      <h2>{ui.about.capabilitiesTitle}</h2>
      <OpsConsole capabilities={capabilities} lang={lang} label={ui.about.opsAria}/>
      <div className={styles.capabilitiesGrid}>{capabilities.map((item, index) => <CapabilityCard item={item} index={index} key={item.node || item.title}/>)}</div>
    </section>
  </main>;
}
