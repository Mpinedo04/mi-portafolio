import { notFound } from 'next/navigation';
import { Analytics } from '@vercel/analytics/next';
import { getContent } from '@/data/content';
import { caseStudyPath } from '@/data/reports';
import { isLocale, locales } from '@/i18n/config';
import { t } from '@/i18n/ui';
import { fontVariables } from '@/lib/fonts';
import { ogImage, siteUrl } from '@/lib/seo';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import ParticleBackground from '@/components/ParticleBackground';
import ScrollProgress from '@/components/ScrollProgress';
import SideScrollRail from '@/components/SideScrollRail';
import CommandPalette from '@/components/CommandPalette';
import PageEffects from '@/components/PageEffects';
import styles from './layout.module.css';
import '../globals.css';
import '../effects.css';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { homeContent } = getContent(lang);
  const ui = t(lang);
  return {
    metadataBase: new URL(siteUrl),
    title: homeContent.seo.metaTitle,
    description: homeContent.seo.metaDescription,
    applicationName: ui.seo.siteName,
    authors: [{ name: 'Miguel Pinedo', url: 'https://github.com/Mpinedo04' }],
    openGraph: { type: 'website', siteName: ui.seo.siteName, images: [{ ...ogImage, alt: ui.seo.ogAlt }] },
    twitter: { card: 'summary_large_image', images: [{ ...ogImage, alt: ui.seo.ogAlt }] },
    icons: { icon: '/assets/favicon.svg', shortcut: '/assets/favicon.svg' },
  };
}

const withSubject = (url, subject) => (url && url.startsWith('mailto:') ? `${url.split('?')[0]}?subject=${encodeURIComponent(subject)}` : url);

export default async function WebsiteLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const ui = t(lang);
  const { siteSettings, projectsWithReports, contactContent } = getContent(lang);
  const paletteProjects = projectsWithReports.map((project) => ({
    title: project.title || '',
    slug: project.slug || '',
    tags: project.tags || [],
    casePath: caseStudyPath(project),
  }));
  const rawEmail = contactContent.links?.find((item) => item.iconKey === 'mail')?.url || null;
  const email = rawEmail ? withSubject(rawEmail, ui.form.subject) : null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        name: siteSettings.brandName || 'Miguel Pinedo',
        url: siteUrl,
        jobTitle: lang === 'en' ? 'Cybersecurity & Systems Technician' : lang === 'ca' ? 'Tècnic en ciberseguretat i sistemes' : 'Técnico en ciberseguridad y sistemas',
        sameAs: ['https://github.com/Mpinedo04'],
        knowsAbout: ['Cybersecurity', 'SOC', 'Wazuh', 'SIEM', 'MITRE ATT&CK', 'Linux', 'Windows Server', 'Next.js', 'Rust', 'TypeScript'],
      },
      {
        '@type': 'WebSite',
        name: ui.seo.siteName,
        url: siteUrl,
        inLanguage: locales,
      },
    ],
  };

  return <html lang={lang} className={fontVariables} data-scroll-behavior="smooth">
    <body>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}/>
      <div className={styles.root}>
        <ParticleBackground/>
        <ScrollProgress/>
        <SideScrollRail/>
        <PageTransition>
          <Header settings={siteSettings} lang={lang}/>
          {children}
          <Footer settings={siteSettings} lang={lang}/>
        </PageTransition>
        <CommandPalette lang={lang} projects={paletteProjects} cvUrl={siteSettings.cvUrl} email={email}/>
        <PageEffects/>
        <Analytics/>
      </div>
    </body>
  </html>;
}
