
import { Calendar } from 'lucide-react';
import styles from './CalendlyButton.module.css';

const WA_NUMBER  = '250790603652'; // ← replace with your real number
const WA_MESSAGE = encodeURIComponent("Hi DevSquad! 👋 I'd like to book a free call to discuss a project.");
const WA_URL     = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export default function CalendlyButton({ variant = 'primary', label = 'Book a free call' }) {
  return (
    <a
      href={WA_URL}
      target="_blank"
      rel="noreferrer"
      className={variant === 'primary' ? styles.btnPrimary : styles.btnOutline}
    >
      <Calendar size={16} />
      {label}
    </a>
  );
}