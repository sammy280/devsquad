import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Code2, Palette, Server, BookOpen, Wrench, Star, Quote } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { getTeam, getServices, getTestimonials } from '../api';
import CalendlyButton from '../components/CalendlyButton';
import styles from './Home.module.css';

const SVC_ICONS = {
  '🌐': <Zap size={20}/>,
  '📱': <Code2 size={20}/>,
  '🎨': <Palette size={20}/>,
  '🔌': <Server size={20}/>,
  '📚': <BookOpen size={20}/>,
  '🛠️': <Wrench size={20}/>,
};

// Map project titles → screenshot filenames
const SCREENSHOTS = {
  'ShopEase Platform':    '/projects/shopease.png',
  'Analytics Hub':         '/projects/analytics.png',
  'LearnSpace LMS':        '/projects/learnspace.png',
  'ClinicBook App':        '/projects/clinicbook.png',
  'QuickBite Ordering':    '/projects/quickbite.png',
  'Tutor Portfolio Site':  '/projects/tutor.png',
};

function Avatar({ initials, size = 72 }) {
  return (
    <div className={styles.avatar} style={{ width: size, height: size, fontSize: size * 0.35 }}>
      {initials}
    </div>
  );
}

function Stars({ n = 5 }) {
  return (
    <div className={styles.stars}>
      {Array.from({ length: n }).map((_, i) => <Star key={i} size={13} fill="currentColor"/>)}
    </div>
  );
}

export default function Home() {
  const { data: team,         loading: tl } = useFetch(getTeam);
  const { data: services,     loading: sl } = useFetch(getServices);
  const { data: testimonials, loading: rl } = useFetch(getTestimonials);

  return (
    <>
      {/* ── HERO ─────────────────────────────────────── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroTag}>
            <span className={styles.dot} />
            Available for new projects
          </div>
          <h1 className={styles.heroTitle}>
            We build things<br/>that <em>work beautifully.</em>
          </h1>
          <p className={styles.heroSub}>
            A two-person team crafting web apps, mobile experiences, and digital designs — clean code meets thoughtful design.
          </p>
          <div className={styles.heroBtns}>
            <CalendlyButton label="Book a free call" variant="primary" />
            <Link to="/projects" className="btn-outline">View our work <ArrowRight size={15}/></Link>
          </div>
          <div className={styles.heroStats}>
            {[['20+','Projects delivered'],['15+','Happy clients'],['3+','Years experience']].map(([n, l]) => (
              <div key={l}>
                <div className={styles.statN}>{n}</div>
                <div className={styles.statL}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────── */}
      <section id="about" className={styles.about}>
        <div className="section-header">
          <div className="eyebrow">The team</div>
          <h2>Two minds. One squad.</h2>
          <p>We combine frontend craft and backend power to ship complete, polished products.</p>
        </div>
        {tl ? <div className="spinner"/> : (
          <div className={styles.teamGrid}>
            {(team || []).map((m) => (
              <div key={m.id} className={`card ${styles.teamCard}`}>
                <Avatar initials={m.avatar_initials}/>
                <h3 className={styles.memberName}>{m.name}</h3>
                <p className={styles.memberRole}>{m.role}</p>
                <p className={styles.memberBio}>{m.bio}</p>
                <div className={styles.skillTags}>
                  {(m.skills || []).map((s) => (
                    <span key={s} className={styles.skillTag}>{s}</span>
                  ))}
                </div>
                <div className={styles.memberLinks}>
                  {m.github_url   && <a href={m.github_url}   target="_blank" rel="noreferrer" className={styles.mlink}>GitHub ↗</a>}
                  {m.linkedin_url && <a href={m.linkedin_url} target="_blank" rel="noreferrer" className={styles.mlink}>LinkedIn ↗</a>}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── SERVICES ─────────────────────────────────── */}
      <section id="services" className={styles.services}>
        <div className="section-header">
          <div className="eyebrow">What we do</div>
          <h2>Services we offer</h2>
          <p>From concept to launch — and everything in between.</p>
        </div>
        {sl ? <div className="spinner"/> : (
          <div className={styles.svcGrid}>
            {(services || []).map((s) => (
              <div key={s.id} className={styles.svcCard}>
                <div className={styles.svcIcon}>{SVC_ICONS[s.icon] || <Zap size={20}/>}</div>
                <h4 className={styles.svcName}>{s.title}</h4>
                <p className={styles.svcDesc}>{s.description}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── PORTFOLIO PREVIEW ────────────────────────── */}
      <section id="portfolio" className={styles.portfolioPreview}>
        <div className={styles.portfolioHeader}>
          <div>
            <div className="eyebrow">Selected work</div>
            <h2 className={styles.portfolioTitle}>Projects we're proud of</h2>
          </div>
          <Link to="/projects" className="btn-outline">See all projects <ArrowRight size={15}/></Link>
        </div>

        <div className={styles.previewGrid}>
          {[
            { title:'ShopEase Platform', cat:'E-commerce',    desc:'Full-stack e-commerce with inventory, payments, and admin dashboard.' },
            { title:'Analytics Hub',      cat:'SaaS',          desc:'Real-time business analytics with dynamic charts and role-based access.' },
            { title:'LearnSpace LMS',     cat:'EdTech',        desc:'Learning management system with course creation and live quiz features.' },
          ].map((p) => (
            <div key={p.title} className={`card ${styles.previewCard}`}>
              <div className={styles.screenshotWrap}>
                <img
                  src={SCREENSHOTS[p.title]}
                  alt={`${p.title} screenshot`}
                  className={styles.screenshot}
                />
              </div>
              <div className={styles.previewInfo}>
                <span className={styles.previewCat}>{p.cat}</span>
                <h4 className={styles.previewTitle}>{p.title}</h4>
                <p className={styles.previewDesc}>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section id="testimonials" className={styles.testimonials}>
        <div className="section-header">
          <div className="eyebrow">Client feedback</div>
          <h2>What people say</h2>
          <p>We let our clients do the talking.</p>
        </div>
        {rl ? <div className="spinner"/> : (
          <div className={styles.testiGrid}>
            {(testimonials || []).map((t) => (
              <div key={t.id} className={`card ${styles.testiCard}`}>
                <Quote size={20} className={styles.quoteIcon}/>
                <Stars n={t.rating}/>
                <p className={styles.testiContent}>{t.content}</p>
                <div className={styles.testiAuthor}>
                  <div className={styles.testiAv}>{t.avatar_initials}</div>
                  <div>
                    <div className={styles.testiName}>{t.author_name}</div>
                    <div className={styles.testiRole}>{t.author_role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── CTA BANNER ───────────────────────────────── */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2>Ready to start your project?</h2>
          <p>Let's talk about what you're building. Pick a time that works for you.</p>
          <div className={styles.ctaBtns}>
            <CalendlyButton label="Book a free call" variant="primary" />
            <Link to="/contact" className={styles.ctaSecondary}>Or send a message <ArrowRight size={14}/></Link>
          </div>
        </div>
      </section>
    </>
  );
}
