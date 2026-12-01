'use client';

import { useMemo, useState } from 'react';
import { t } from '@/i18n/ui';
import ProjectCard from './ProjectCard';
import styles from './ProjectsExplorer.module.css';

const normalize = (value = '') => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

function categoryKey(raw = '') {
  const clean = normalize(raw);
  if (clean.includes('lab') || clean.includes('soc') || clean.includes('ciber') || clean.includes('sistem') || clean.includes('system')) return 'lab';
  if (clean.includes('aplic') || clean.includes('app')) return 'app';
  if (clean.includes('web')) return 'web';
  return 'other';
}

export default function ProjectsExplorer({ projects = [], lang = 'es' }) {
  const ui = t(lang).projects;
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const counts = useMemo(() => {
    const map = { all: projects.length, lab: 0, app: 0, web: 0 };
    projects.forEach((project) => {
      const key = categoryKey(project.category);
      if (key in map) map[key] += 1;
    });
    return map;
  }, [projects]);

  const filters = [
    { key: 'all', label: ui.filterAll, count: counts.all },
    { key: 'lab', label: ui.filterLab, count: counts.lab },
    { key: 'app', label: ui.filterApp, count: counts.app },
    { key: 'web', label: ui.filterWeb, count: counts.web },
  ].filter((item) => item.key === 'all' || item.count > 0);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    return projects.filter((project) => {
      if (category !== 'all' && categoryKey(project.category) !== category) return false;
      if (!needle) return true;
      const haystack = normalize([
        project.title,
        project.subtitle,
        project.description,
        project.category,
        ...(project.tags || []),
      ].join(' '));
      return haystack.includes(needle);
    });
  }, [category, projects, query]);

  const hasFilter = category !== 'all' || query.trim().length > 0;

  return <div className={styles.wrap}>
    <div className={styles.toolbar}>
      <div className={styles.tabs} role="tablist" aria-label={ui.title}>
        {filters.map((item) => {
          const active = category === item.key;
          return <button
            key={item.key}
            type="button"
            role="tab"
            aria-selected={active}
            className={`${styles.tab} ${active ? styles.tabActive : ''}`}
            onClick={() => setCategory(item.key)}
          >
            <span>{item.label}</span>
            <span className={styles.count}>{item.count}</span>
          </button>;
        })}
      </div>

      <div className={styles.searchBox}>
        <svg className={styles.searchIcon} viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5"/>
          <path d="m20 20-4.2-4.2"/>
        </svg>
        <input
          type="search"
          className={styles.searchInput}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={ui.searchPlaceholder}
          aria-label={ui.searchPlaceholder}
        />
        {query && <button type="button" className={styles.clearBtn} onClick={() => setQuery('')} aria-label={ui.clearFilter}>×</button>}
      </div>
    </div>

    <div className={styles.meta} aria-live="polite">
      <span>{ui.showing(filtered.length, projects.length)}</span>
      {hasFilter && <button type="button" className={styles.resetLink} onClick={() => { setCategory('all'); setQuery(''); }}>{ui.clearFilter}</button>}
    </div>

    {filtered.length > 0
      ? <div className={styles.grid}>
          {filtered.map((project, index) => <ProjectCard project={project} index={index} headingLevel="h2" lang={lang} key={project._id || project.slug}/>)}
        </div>
      : <div className={styles.empty}>
          <p>{ui.empty}</p>
          <button type="button" className="btn-ghost" onClick={() => { setCategory('all'); setQuery(''); }}>{ui.clearFilter}</button>
        </div>}
  </div>;
}
