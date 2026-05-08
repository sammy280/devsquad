import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

const links = [
  { to: '/#about',        label: 'About'    },
  { to: '/#services',     label: 'Services' },
  { to: '/projects',      label: 'Work'     },
  { to: '/#testimonials', label: 'Reviews'  },
  { to: '/contact',       label: 'Contact'  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo}>
        Dev<span>Squad</span>
      </Link>

      <ul className={`${styles.links} ${open ? styles.open : ''}`}>
        {links.map((l) => (
          <li key={l.to}>
            <a href={l.to} className={styles.link} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          </li>
        ))}
        <li className={styles.mobileCta}>
          <Link to="/contact" className="btn-primary">Hire us</Link>
        </li>
      </ul>

      <div className={styles.right}>
        <Link to="/contact" className={`btn-primary ${styles.desktopCta}`}>Hire us</Link>
        <button className={styles.burger} onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </nav>
  );
}
