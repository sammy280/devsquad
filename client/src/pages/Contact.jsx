import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { submitContact } from '../api';
import CalendlyButton from '../components/CalendlyButton';
import styles from './Contact.module.css';

const SERVICES = ['Web Development','App Development','UI / UX Design','API / Backend','Tutoring','Other'];

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', subject:'', service:'', message:'' });
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim())              e.name    = 'Name is required';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required';
    if (form.message.trim().length < 10)  e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors((ev) => ({ ...ev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await submitContact({
        name: form.name, email: form.email,
        subject: form.service ? `[${form.service}] ${form.subject}` : form.subject,
        message: form.message,
      });
      setSuccess(true);
      setForm({ name:'', email:'', subject:'', service:'', message:'' });
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || 'Failed to send. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <section className={styles.header}>
        <div className="eyebrow">Contact</div>
        <h1>Let's build something.</h1>
        <p>Tell us about your project — we'll get back to you within 24 hours.</p>
      </section>

      <section className={styles.body}>
        <div className={styles.infoCol}>
          <h2>Reach us directly</h2>
          <p>Whether you have a detailed brief or just an idea, we're happy to chat.</p>

          <div className={styles.contactItems}>
            <div className={styles.cItem}><div className={styles.cIcon}><Mail size={18}/></div><div><strong>Email</strong><span>hello@devsquad.rw</span></div></div>
            <div className={styles.cItem}><div className={styles.cIcon}><Phone size={18}/></div><div><strong>Phone / WhatsApp</strong><span>+250 790 60 36 52</span></div></div>
            <div className={styles.cItem}><div className={styles.cIcon}><MapPin size={18}/></div><div><strong>Location</strong><span>Kigali, Rwanda</span></div></div>
          </div>

          <div className={styles.bookCall}>
            <p>Prefer a quick chat?</p>
            <CalendlyButton label="Book a free 30-min call" variant="outline" />
          </div>

          <div className={styles.availability}>
            <div className={styles.dot}/>
            Available for new projects
          </div>
        </div>

        <div className={styles.formCol}>
          {success ? (
            <div className={styles.successBox}>
              <CheckCircle size={48} color="var(--accent2)"/>
              <h3>Message sent!</h3>
              <p>Thanks for reaching out. We'll be in touch within 24 hours.</p>
              <button className="btn-outline" onClick={() => setSuccess(false)}>Send another</button>
            </div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Your name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Amina Mukamana"/>
                  {errors.name && <span className={styles.err}>{errors.name}</span>}
                </div>
                <div className={styles.field}>
                  <label>Email address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="amina@example.com"/>
                  {errors.email && <span className={styles.err}>{errors.email}</span>}
                </div>
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label>Service you need</label>
                  <select name="service" value={form.service} onChange={handleChange}>
                    <option value="">Select a service...</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label>Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Brief project title"/>
                </div>
              </div>

              <div className={styles.field}>
                <label>Your message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your project, timeline, and budget..."
                />
                {errors.message && <span className={styles.err}>{errors.message}</span>}
              </div>

              {errors.submit && <p className={styles.err}>{errors.submit}</p>}

              <button type="submit" className="btn-primary" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
                {loading ? 'Sending…' : <><Send size={16}/> Send message</>}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
