import { Fragment } from 'react';
import Link from 'next/link';
import { localePath } from '@/i18n/config';
import { t } from '@/i18n/ui';
import { resolveReportImageSrc, safeHref } from '@/lib/reportUtils';
import ArrowIcon from './ArrowIcon';
import CodeBlock from './CodeBlock';
import { LightboxImage } from './EvidenceLightbox';
import styles from './PortableTextRenderer.module.css';

/*
 * Renderizador nativo sin dependencias para los informes en formato Portable Text JSON.
 * Soporta bloques (h1→h2, h2, h3, normal, blockquote), listas (bullet/number),
 * marcas anidadas (strong, em, code, link sanitizado), tablas semánticas, código, imágenes y descargas.
 */

const isInternalRoute = (href) => href.startsWith('/')
  && !href.startsWith('/assets/')
  && !href.startsWith('/config/')
  && !/\.(pdf|xml|svg|png|jpe?g|webp|zip|csv|txt)$/i.test(href);

function renderSpan(child, markDefs, key, lang) {
  let node = child?.text ?? '';
  const marks = child?.marks || [];
  marks.forEach((mark, index) => {
    const k = `${key}-m${index}`;
    if (mark === 'strong') { node = <strong key={k}>{node}</strong>; return; }
    if (mark === 'em') { node = <em key={k}>{node}</em>; return; }
    if (mark === 'code') { node = <code key={k}>{node}</code>; return; }
    const def = markDefs.find((item) => item._key === mark);
    if (def?._type === 'link') {
      const href = safeHref(def.href);
      if (isInternalRoute(href)) {
        node = <Link key={k} href={localePath(lang, href)}>{node}</Link>;
      } else {
        const external = /^https?:\/\//i.test(href);
        node = <a key={k} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{node}</a>;
      }
    }
  });
  return <Fragment key={key}>{node}</Fragment>;
}

function renderBlockChildren(block, lang) {
  const markDefs = block.markDefs || [];
  return (block.children || []).map((child, idx) => renderSpan(child, markDefs, child._key || idx, lang));
}

// Agrupa bloques consecutivos con listItem (bullet / number) en <ul> / <ol>.
function groupNodes(blocks = []) {
  const groups = [];
  let activeList = null;

  blocks.forEach((block, index) => {
    if (!block) return;
    if (block._type === 'block' && block.listItem) {
      const listType = block.listItem === 'number' ? 'ol' : 'ul';
      if (!activeList || activeList.listType !== listType) {
        activeList = { _type: 'listGroup', listType, key: `list-${block._key || index}`, items: [] };
        groups.push(activeList);
      }
      activeList.items.push(block);
    } else {
      activeList = null;
      groups.push(block);
    }
  });

  return groups;
}

export default function PortableTextRenderer({ value, lang = 'es', headingIds = null }) {
  const ui = t(lang).report;
  const groups = groupNodes(value || []);

  return <div className={styles.content}>
    {groups.map((item, index) => {
      const key = item._key || item.key || `blk-${index}`;

      if (item._type === 'listGroup') {
        const ListTag = item.listType;
        return <ListTag key={key}>
          {item.items.map((entry, idx) => <li key={entry._key || idx}>{renderBlockChildren(entry, lang)}</li>)}
        </ListTag>;
      }

      if (item._type === 'codeBlock') {
        return <CodeBlock
          key={key}
          caption={item.caption}
          language={item.language}
          code={item.code}
          copyLabel={ui.copy}
          copiedLabel={ui.copied}
          copyAria={ui.copyCodeAria}
        />;
      }

      if (item._type === 'reportImage') {
        const src = resolveReportImageSrc(item);
        if (!src) return null;
        return <figure className={styles.figure} key={key}>
          <LightboxImage src={src} alt={item.alt || item.caption || ui.evidence} caption={item.caption} zoomLabel={ui.lightboxZoom}/>
          {item.caption && <figcaption>{item.caption}</figcaption>}
        </figure>;
      }

      if (item._type === 'reportTable') {
        const rows = item.rows || [];
        if (!rows.length) return null;
        const [headerRow, ...bodyRows] = rows;
        const headerCells = Array.isArray(headerRow) ? headerRow : (headerRow.cells || []);
        return <div className={styles.tableWrap} key={key}>
          <table>
            <thead>
              <tr>
                {headerCells.map((cell, cellIndex) => <th scope="col" key={cell._key || cellIndex}>
                  {typeof cell === 'string' ? cell : cell.text}
                </th>)}
              </tr>
            </thead>
            {bodyRows.length > 0 && <tbody>
              {bodyRows.map((row, rowIndex) => {
                const cells = Array.isArray(row) ? row : (row.cells || []);
                return <tr key={row._key || rowIndex}>
                  {cells.map((cell, cellIndex) => <td key={cell._key || cellIndex}>
                    {typeof cell === 'string' ? cell : cell.text}
                  </td>)}
                </tr>;
              })}
            </tbody>}
          </table>
        </div>;
      }

      if (item._type === 'downloadLink') {
        const href = safeHref(item.url || '');
        const label = String(item.label || ui.download).replace(/\s*↓\s*$/u, '');
        return <p className={styles.download} key={key}>
          <a href={href} download><span>{label}</span><ArrowIcon direction="down" size={14}/></a>
        </p>;
      }

      if (item._type === 'block') {
        const children = renderBlockChildren(item, lang);
        const style = item.style || 'normal';
        // El título del informe ya es <h1>; cualquier h1 interno pasa a <h2>.
        if (style === 'h1' || style === 'h2') {
          return <h2 id={headingIds?.get(item._key || key)} className={styles.heading} key={key}>{children}</h2>;
        }
        if (style === 'h3') return <h3 key={key}>{children}</h3>;
        if (style === 'blockquote') return <blockquote key={key}>{children}</blockquote>;
        return <p key={key}>{children}</p>;
      }

      return null;
    })}
  </div>;
}
