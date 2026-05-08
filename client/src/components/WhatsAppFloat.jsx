import { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';
import styles from './WhatsAppFloat.module.css';

const WA_NUMBER = '250790603652'; // ← replace with real number (no + or spaces)
const WA_MESSAGE = encodeURIComponent(
  "Hi DevSquad! 👋 I came across your portfolio and I'd love to discuss a project."
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export default function WhatsAppFloat() {
  const [tooltip, setTooltip] = useState(true);

  return (
    <div className={styles.wrap}>
      {tooltip && (
        <div className={styles.tooltip}>
          <button className={styles.close} onClick={() => setTooltip(false)}>
            <X size={12} />
          </button>
          <p>Chat with us on WhatsApp 🇷🇼</p>
          <span>We reply within minutes</span>
        </div>
      )}
      <a
        href={WA_URL}
        target="_blank"
        rel="noreferrer"
        className={styles.fab}
        aria-label="Chat on WhatsApp"
        onClick={() => setTooltip(false)}
      >
        {/* WhatsApp SVG logo */}
        <svg viewBox="0 0 32 32" fill="white" width="28" height="28" xmlns="http://www.w3.org/2000/svg">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.822.737 5.469 2.027 7.773L0 32l8.476-2.003A15.93 15.93 0 0016 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm0 29.333a13.28 13.28 0 01-6.789-1.861l-.486-.289-5.028 1.188 1.237-4.896-.318-.503A13.267 13.267 0 012.667 16C2.667 8.636 8.636 2.667 16 2.667S29.333 8.636 29.333 16 23.364 29.333 16 29.333zm7.307-9.907c-.4-.2-2.368-1.168-2.735-1.302-.367-.133-.634-.2-.901.2-.267.4-1.034 1.302-1.268 1.569-.233.267-.467.3-.867.1-.4-.2-1.688-.622-3.216-1.983-1.188-1.06-1.99-2.369-2.224-2.769-.233-.4-.025-.616.175-.815.18-.18.4-.467.6-.7.2-.233.267-.4.4-.667.133-.267.067-.5-.033-.7-.1-.2-.901-2.169-1.234-2.969-.325-.78-.655-.674-.901-.686l-.768-.013c-.267 0-.7.1-1.067.5-.367.4-1.4 1.368-1.4 3.337 0 1.969 1.433 3.872 1.633 4.139.2.267 2.822 4.306 6.836 6.037.955.412 1.7.658 2.282.842.959.305 1.832.262 2.522.159.769-.115 2.368-.969 2.702-1.904.333-.935.333-1.736.233-1.904-.1-.167-.367-.267-.767-.467z"/>
        </svg>
        <span className={styles.pulse} />
      </a>
    </div>
  );
}
