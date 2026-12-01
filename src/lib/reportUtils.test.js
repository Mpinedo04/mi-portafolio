import { describe, expect, it } from 'vitest';
import { reports } from '@/data/reports';
import { blockPlainText, extractReportMeta, resolveReportImageSrc, safeHref, slugifyHeading } from './reportUtils';

describe('lib/reportUtils', () => {
  it('slugifies Spanish and accented headings cleanly', () => {
    expect(slugifyHeading('1. Introducción & Análisis SOC')).toBe('1-introduccion-analisis-soc');
    expect(slugifyHeading('Configuración de Ñandú / Firewall')).toBe('configuracion-de-nandu-firewall');
    expect(slugifyHeading('   !!!   ')).toBe('seccion');
    expect(slugifyHeading('')).toBe('seccion');
  });

  it('extracts plain text from portable text blocks', () => {
    expect(blockPlainText({ children: [{ text: 'Hola ' }, { text: 'Wazuh' }] })).toBe('Hola Wazuh');
    expect(blockPlainText(null)).toBe('');
    expect(blockPlainText({})).toBe('');
  });

  it('resolves local and nested image sources', () => {
    expect(resolveReportImageSrc({ image: { asset: { url: '/assets/a.png' } } })).toBe('/assets/a.png');
    expect(resolveReportImageSrc({ url: '/assets/b.png' })).toBe('/assets/b.png');
    expect(resolveReportImageSrc(null)).toBe('');
  });

  it('sanitizes dangerous href schemes while permitting safe URLs', () => {
    expect(safeHref('/proyectos')).toBe('/proyectos');
    expect(safeHref('#seccion-1')).toBe('#seccion-1');
    expect(safeHref('https://github.com/Mpinedo04')).toBe('https://github.com/Mpinedo04');
    expect(safeHref('http://example.com')).toBe('http://example.com');
    expect(safeHref('mailto:miguel@example.com')).toBe('mailto:miguel@example.com');
    expect(safeHref('tel:+34123456789')).toBe('tel:+34123456789');

    expect(safeHref('javascript:alert(1)')).toBe('#');
    expect(safeHref('  JaVaScRiPt:alert(1)  ')).toBe('#');
    expect(safeHref('data:text/html,<script>alert(1)</script>')).toBe('#');
    expect(safeHref('vbscript:msgbox(1)')).toBe('#');
    expect(safeHref('')).toBe('#');
  });

  it('deduplicates repeated heading IDs and counts reading time', () => {
    const body = [
      { _type: 'block', _key: 'k1', style: 'h2', children: [{ text: 'Resumen' }] },
      { _type: 'block', _key: 'k2', style: 'normal', children: [{ text: 'Palabra '.repeat(250) }] },
      { _type: 'block', _key: 'k3', style: 'h2', children: [{ text: 'Resumen' }] },
      { _type: 'reportImage', _key: 'img1', url: '/assets/ev.png', alt: 'Captura', caption: 'Pie' },
    ];
    const meta = extractReportMeta(body);
    expect(meta.headings).toEqual([
      { id: 'resumen', text: 'Resumen' },
      { id: 'resumen-2', text: 'Resumen' },
    ]);
    expect(meta.headingIds.get('k1')).toBe('resumen');
    expect(meta.headingIds.get('k3')).toBe('resumen-2');
    expect(meta.images).toHaveLength(1);
    expect(meta.images[0].src).toBe('/assets/ev.png');
    expect(meta.readingMinutes).toBeGreaterThanOrEqual(1);
  });

  it('extracts valid metadata from all bundled technical reports', () => {
    expect(reports.length).toBeGreaterThanOrEqual(5);
    reports.forEach((report) => {
      const meta = extractReportMeta(report.body);
      const uniqueIds = new Set(meta.headings.map((heading) => heading.id));
      expect(uniqueIds.size).toBe(meta.headings.length);
      expect(meta.headings.length).toBeGreaterThan(0);
      expect(meta.readingMinutes).toBeGreaterThanOrEqual(1);
    });
  });
});
