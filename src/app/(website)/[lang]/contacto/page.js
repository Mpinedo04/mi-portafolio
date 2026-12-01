import { getContent } from '@/data/content';
import { t } from '@/i18n/ui';
import ContactLinks from '@/components/ContactLinks';
import ContactForm from '@/components/ContactForm';
import CopyEmailButton from '@/components/CopyEmailButton';
import { pageMetadata } from '@/lib/seo';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const { contactContent } = getContent(lang);
  return pageMetadata({ title: contactContent.seo.metaTitle, description: contactContent.seo.metaDescription, path: '/contacto', lang });
}

// El asunto del correo va en el idioma de la página.
const withSubject = (url, subject) => (url.startsWith('mailto:') ? `${url.split('?')[0]}?subject=${encodeURIComponent(subject)}` : url);

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const ui = t(lang);
  const { contactContent } = getContent(lang);
  const email = contactContent.links?.find((item) => item.iconKey === 'mail');
  const otherLinks = (contactContent.links || []).filter((item) => item !== email);
  const formId = contactContent.formspreeId || process.env.NEXT_PUBLIC_FORMSPREE_ID || '';
  const cleanEmailUrl = email?.url || '';
  const plainEmail = cleanEmailUrl.replace(/^mailto:/i, '').split('?')[0];

  return <main id="main-content" className="page-main">
    <section id="contacto" className={`page-section ${styles.section}`}>
      <div className={`spotlight-card ${styles.card}`}>
        <p className="section-label">{contactContent.sectionLabel}</p>
        <h1 className="page-title">{contactContent.title}</h1>
        <p className="availability-pill availability-center"><span className="availability-dot" aria-hidden="true"/>{ui.contact.availability}</p>
        <p className={styles.subtitle}>{contactContent.subtitle}</p>
        {formId && <ContactForm formId={formId} lang={lang}/>}
        {formId && email && <p className={styles.or}>{ui.contact.orWrite}</p>}
        {email && <div className={styles.ctaRow}>
          <a className="btn-primary" href={withSubject(cleanEmailUrl, ui.form.subject)}>{email.label}</a>
          {plainEmail && <CopyEmailButton email={plainEmail} label={ui.contact.copyEmail} copiedLabel={ui.contact.copiedEmail}/>}
        </div>}
        <ContactLinks links={otherLinks}/>
      </div>
    </section>
  </main>;
}
