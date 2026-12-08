import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { locales } from '@/i18n/config';
import { t, ui } from '@/i18n/ui';
import { caseStudyPath, reports } from '@/data/reports';
import { getContent } from './index';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const publicFile = (urlPath) => path.join(rootDir, 'public', urlPath.replace(/^\/+/, ''));

const EXPECTED_NEW_SLUGS = [
  'temas-linux-cosmic',
  'analizador-repos',
  'fluidlab-3d',
  'soundforge-audio',
];

describe('data/content integrity', () => {
  it('provides complete localized content across es, en, and ca with 10 projects each', () => {
    const byLang = Object.fromEntries(locales.map((lang) => [lang, getContent(lang)]));

    locales.forEach((lang) => {
      const data = byLang[lang];
      expect(data.projects).toHaveLength(10);
      expect(data.projectsWithReports).toHaveLength(10);

      const slugs = data.projects.map((project) => project.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
      EXPECTED_NEW_SLUGS.forEach((slug) => expect(slugs).toContain(slug));

      data.projects.forEach((project) => {
        expect(project.title.trim().length).toBeGreaterThan(0);
        expect(project.description.trim().length).toBeGreaterThan(20);
        expect(Array.isArray(project.tags) && project.tags.length).toBeGreaterThan(0);
        expect(Array.isArray(project.externalLinks) && project.externalLinks.length).toBeGreaterThan(0);
      });

      expect(data.homeContent.seo.metaTitle).toBeTruthy();
      expect(data.aboutContent.seo.metaTitle).toBeTruthy();
      expect(data.studiesContent.seo.metaTitle).toBeTruthy();
      expect(data.contactContent.seo.metaTitle).toBeTruthy();
      expect(data.experienceContent.items).toHaveLength(3);
      expect(data.contactContent.links.some((link) => link.url.includes('mpinedofaci@gmail.com'))).toBe(true);
    });

    // Ensure EN and CA actually override ES copy for every newly added project
    EXPECTED_NEW_SLUGS.forEach((slug) => {
      const esProject = byLang.es.projects.find((item) => item.slug === slug);
      const enProject = byLang.en.projects.find((item) => item.slug === slug);
      const caProject = byLang.ca.projects.find((item) => item.slug === slug);
      expect(enProject.description).not.toBe(esProject.description);
      expect(caProject.description).not.toBe(esProject.description);
      expect(enProject.subtitle).not.toBe(esProject.subtitle);
      expect(caProject.subtitle).not.toBe(esProject.subtitle);
    });
  });

  it('verifies every local image, icon, CV, and report download exists in public/', () => {
    const data = getContent('es');

    expect(fs.existsSync(publicFile(data.siteSettings.cvUrl))).toBe(true);

    data.projects.forEach((project) => {
      if (project.mainImage?.startsWith('/')) {
        expect(fs.existsSync(publicFile(project.mainImage)), `Missing ${project.mainImage}`).toBe(true);
      }
      (project.externalLinks || []).forEach((link) => {
        if (link.url?.startsWith('/')) {
          expect(fs.existsSync(publicFile(link.url)), `Missing ${link.url}`).toBe(true);
        }
      });
    });

    data.capabilities.forEach((capability) => {
      const iconPath = `/assets/${capability.iconKey}.svg`;
      expect(fs.existsSync(publicFile(iconPath)), `Missing ${iconPath}`).toBe(true);
    });

    reports.forEach((report) => {
      (report.body || []).forEach((block) => {
        if (block._type === 'reportImage' && block.url?.startsWith('/')) {
          expect(fs.existsSync(publicFile(block.url)), `Missing report image ${block.url}`).toBe(true);
        }
        if (block._type === 'downloadLink' && block.url?.startsWith('/')) {
          expect(fs.existsSync(publicFile(block.url)), `Missing report file ${block.url}`).toBe(true);
        }
      });
    });
  });

  it('maps all 5 technical reports to existing projects and resolves caseStudyPath', () => {
    const { projectsWithReports } = getContent('es');
    const validSlugs = new Set(projectsWithReports.map((project) => project.slug));
    const pairKeys = new Set();

    reports.forEach((report) => {
      expect(validSlugs.has(report.projectSlug)).toBe(true);
      const key = `${report.projectSlug}/${report.slug}`;
      expect(pairKeys.has(key)).toBe(false);
      pairKeys.add(key);
    });

    const wazuh = projectsWithReports.find((project) => project.slug === 'laboratorio-soc-wazuh');
    const stageplot = projectsWithReports.find((project) => project.slug === 'stageplot-studio');
    const repopulse = projectsWithReports.find((project) => project.slug === 'analizador-repos');

    expect(caseStudyPath(wazuh)).toBe('/proyectos/laboratorio-soc-wazuh/informe');
    expect(caseStudyPath(stageplot)).toBe('/proyectos/stageplot-studio/informe/caso-stageplot-studio');
    expect(caseStudyPath(repopulse)).toBeNull();
  });

  it('keeps security.txt, canonical URL, email, and Flag 03 intact', () => {
    const securityTxt = fs.readFileSync(publicFile('/.well-known/security.txt'), 'utf8');
    expect(securityTxt).toContain('FLAG{rfc9116_security_txt}');
    expect(securityTxt).toContain('mpinedofaci@gmail.com');
    expect(securityTxt).toContain('portafolio-miguel-pinedo.vercel.app');
  });

  it('maintains key parity across es/en/ca in ui.js without baked-in Unicode button arrows', () => {
    const baseSections = Object.keys(ui.es).sort();
    const arrowRe = /[→←↗↓]/u;

    locales.forEach((lang) => {
      const dict = t(lang);
      expect(Object.keys(dict).sort()).toEqual(baseSections);
      baseSections.forEach((section) => {
        expect(Object.keys(dict[section]).sort(), `Key mismatch in ui.${lang}.${section}`).toEqual(Object.keys(ui.es[section]).sort());
      });
      expect(dict.header.nav.trim().length).toBeGreaterThan(0);

      const cleanButtonLabels = [
        dict.featured.all,
        dict.home.seeProfile,
        dict.project.openCase,
        dict.project.back,
        dict.project.openDemo,
        dict.project.openCode,
        dict.project.prevProject,
        dict.project.nextProject,
        dict.report.back,
        dict.report.backToList,
        dict.report.lightboxOpen,
        dict.report.prevReport,
        dict.report.nextReport,
        dict.reportsIndex.back,
        dict.notFound.back,
      ];
      cleanButtonLabels.forEach((label) => {
        expect(arrowRe.test(label), `Unexpected Unicode arrow in "${label}" (${lang})`).toBe(false);
      });

      getContent(lang).projects.forEach((project) => {
        (project.externalLinks || []).forEach((link) => {
          expect(arrowRe.test(link.label || ''), `Unexpected Unicode arrow in externalLink "${link.label}" (${lang})`).toBe(false);
        });
      });
    });
  });
});
