export function slugifyHeading(text = '') {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'seccion';
}

export function blockPlainText(block) {
  if (!block || !Array.isArray(block.children)) return '';
  return block.children.map((child) => child?.text || '').join('');
}

export function resolveReportImageSrc(value) {
  if (!value) return '';
  return value.image?.asset?.url || value.url || '';
}

export function safeHref(raw = '') {
  const value = String(raw || '').trim();
  if (!value) return '#';
  if (value.startsWith('/') || value.startsWith('#')) return value;
  if (/^(https?:|mailto:|tel:)/i.test(value)) return value;
  return '#';
}

// Extrae los encabezados (h2) con IDs únicos, las imágenes de evidencia y el tiempo estimado de lectura.
export function extractReportMeta(body = []) {
  const headings = [];
  const headingIds = new Map();
  const images = [];
  const usedSlugs = new Map();
  let words = 0;

  (body || []).forEach((block, index) => {
    if (!block) return;
    const key = block._key || `blk-${index}`;
    if (block._type === 'block') {
      const text = blockPlainText(block).trim();
      if (text) words += text.split(/\s+/).length;
      if ((block.style === 'h2' || block.style === 'h1') && text) {
        const base = slugifyHeading(text);
        const count = (usedSlugs.get(base) || 0) + 1;
        usedSlugs.set(base, count);
        const id = count === 1 ? base : `${base}-${count}`;
        headingIds.set(key, id);
        headings.push({ id, text });
      }
    } else if (block._type === 'reportTable') {
      (block.rows || []).forEach((row) => {
        const cells = Array.isArray(row) ? row : (row.cells || []);
        cells.forEach((cell) => {
          const text = typeof cell === 'string' ? cell : (cell?.text || '');
          if (text.trim()) words += text.trim().split(/\s+/).length;
        });
      });
    } else if (block._type === 'codeBlock' && block.code) {
      words += Math.ceil(String(block.code).split(/\s+/).length * 0.5);
    } else if (block._type === 'reportImage') {
      const src = resolveReportImageSrc(block);
      if (src) {
        images.push({
          key,
          src,
          alt: block.alt || block.caption || '',
          caption: block.caption || '',
        });
      }
    }
  });

  const readingMinutes = Math.max(1, Math.round(words / 210));
  return { headings, headingIds, images, readingMinutes };
}
