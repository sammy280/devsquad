import { Link } from 'react-router-dom';
import { GitFork, Link2, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <span className={styles.logo}>Dev<span>Squad</span></span>
          <p>Building digital products that work beautifully. Based in Kigali, Rwanda.</p>
          <div className={styles.socials}>
            <a href="mailto:hello@devsquad.rw" aria-label="Email"><Mail size={17}/></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><GitFork size={17}/></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Link2 size={17}/></a>
          </div>
        </div>
        <div className={styles.col}>
          <h4>Navigate</h4>
          <a href="/#about">About</a>
          <a href="/#services">Services</a>
          <Link to="/projects">Work</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div className={styles.col}>
          <h4>Services</h4>
          <span>Web Development</span>
          <span>App Development</span>
          <span>UI / UX Design</span>
          <span>Tutoring</span>
        </div>
      </div>
      <div className={styles.bottom}>
        <span>© {new Date().getFullYear()} DevSquad. All rights reserved.</span>
        <span>Kigali, Rwanda 🇷🇼</span>
      </div>
    </footer>
  );
}
