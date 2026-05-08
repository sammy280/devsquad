import { useState } from 'react';
import { ExternalLink, GitFork } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { getProjects } from '../api';
import styles from './Projects.module.css';

const SCREENSHOTS = {
  'ShopEase Platform':    '/projects/shopease.png',
  'Analytics Hub':         '/projects/analytics.png',
  'LearnSpace LMS':        '/projects/learnspace.png',
  'ClinicBook App':        '/projects/clinicbook.png',
  'QuickBite Ordering':    '/projects/quickbite.png',
  'Tutor Portfolio Site':  '/projects/tutor.png',
};

// fallback gradient colours if no screenshot
const FALLBACK_COLORS = {
  green:  'linear-gradient(135deg,#d8ede3,#b8d9c9)',
  blue:   'linear-gradient(135deg,#dce8f5,#b8d0ea)',
  amber:  'linear-gradient(135deg,#f5e8dc,#e8d0b8)',
  purple: 'linear-gradient(135deg,#ede8f5,#d0c8ea)',
  coral:  'linear-gradient(135deg,#f5dcd8,#e8c0b8)',
  teal:   'linear-gradient(135deg,#d8f0ec,#b8ddd9)',
};

const CATEGORIES = ['All','E-commerce','SaaS Dashboard','EdTech','Healthcare','Food & Delivery','Personal Brand'];

export default function Projects() {
  const { data: projects, loading, error } = useFetch(getProjects);
  const [filter, setFilter] = useState('All');

  const filtered = (projects || []).filter(
    (p) => filter === 'All' || p.category === filter
  );

  return (
    <main>
      <section className={styles.header}>
        <div className="eyebrow">Portfolio</div>
        <h1>Work we've shipped</h1>
        <p>A showcase of projects across industries — each one built with care and intention.</p>
      </section>

      <section className={styles.main}>
        <div className={styles.filters}>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={`${styles.filterBtn} ${filter === c ? styles.active : ''}`}
              onClick={() => setFilter(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && <div className="spinner"/>}
        {error   && <p className="error-msg">{error}</p>}

        {!loading && !error && (
          <div className={styles.grid}>
            {filtered.map((p) => {
              const screenshot = SCREENSHOTS[p.title];
              return (
                <div key={p.id} className={`card ${styles.projCard}`}>
                  <div className={styles.thumbWrap}>
                    {screenshot ? (
                      <img
                        src={screenshot}
                        alt={`${p.title} screenshot`}
                        className={styles.screenshot}
                      />
                    ) : (
                      <div
                        className={styles.thumbFallback}
                        style={{ background: FALLBACK_COLORS[p.thumbnail_color] || FALLBACK_COLORS.green }}
                      />
                    )}
                    {p.featured && <span className={styles.featuredBadge}>Featured</span>}
                  </div>

                  <div className={styles.info}>
                    <div className={styles.cat}>{p.category}</div>
                    <h3 className={styles.title}>{p.title}</h3>
                    <p className={styles.desc}>{p.description}</p>
                    <div className={styles.tags}>
                      {(p.tech_stack || []).map((t) => (
                        <span key={t} className={styles.tag}>{t}</span>
                      ))}
                    </div>
                    <div className={styles.actions}>
                      {p.live_url   && <a href={p.live_url}   target="_blank" rel="noreferrer" className={styles.actionLink}><ExternalLink size={14}/> Live demo</a>}
                      {p.github_url && <a href={p.github_url} target="_blank" rel="noreferrer" className={styles.actionLink}><GitFork size={14}/> Source</a>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <p style={{ textAlign:'center', color:'var(--ink3)', padding:'48px 0' }}>
            No projects in this category yet.
          </p>
        )}
      </section>
    </main>
  );
}
