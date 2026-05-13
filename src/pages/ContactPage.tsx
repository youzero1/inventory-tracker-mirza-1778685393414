import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { saveContactSubmission } from '@/lib/storage';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './ContactPage.module.css';

type FormData = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

const EMPTY: FormData = { name: '', email: '', phone: '', subject: '', message: '' };

export default function ContactPage() {
  const [form, setForm] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  function setField(key: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    saveContactSubmission({
      name: form.name,
      email: form.email,
      phone: form.phone,
      subject: form.subject,
      message: form.message,
    });
    setSubmitted(true);
    setForm(EMPTY);
  }

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.heroLabel}>Get In Touch</p>
          <h1 className={styles.heroTitle}>Contact Us</h1>
          <p className={styles.heroSubtitle}>
            We&apos;re here to help you find your perfect vehicle.
          </p>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          <div className={styles.grid}>
            {/* Info */}
            <div className={styles.info}>
              <h2 className={styles.infoTitle}>Visit Our Showroom</h2>
              <div className={styles.infoItems}>
                <div className={styles.infoItem}>
                  <MapPin size={20} color="var(--color-gold)" />
                  <div>
                    <p className={styles.infoLabel}>Address</p>
                    <p className={styles.infoValue}>1200 Elite Drive, Beverly Hills, CA 90210</p>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <Phone size={20} color="var(--color-gold)" />
                  <div>
                    <p className={styles.infoLabel}>Phone</p>
                    <a href="tel:+15551234567" className={styles.infoValue}>+1 (555) 123-4567</a>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <Mail size={20} color="var(--color-gold)" />
                  <div>
                    <p className={styles.infoLabel}>Email</p>
                    <a href="mailto:info@autoelite.com" className={styles.infoValue}>info@autoelite.com</a>
                  </div>
                </div>
                <div className={styles.infoItem}>
                  <Clock size={20} color="var(--color-gold)" />
                  <div>
                    <p className={styles.infoLabel}>Hours</p>
                    <p className={styles.infoValue}>Mon–Sat: 9 AM – 7 PM</p>
                    <p className={styles.infoValue}>Sunday: 11 AM – 5 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className={styles.formWrap}>
              {submitted ? (
                <div className={styles.successBox}>
                  <p className={styles.successTitle}>Message Sent!</p>
                  <p className={styles.successText}>Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                  <Button variant="outline" onClick={() => setSubmitted(false)}>Send Another</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className={styles.form} noValidate>
                  <div className={styles.row}>
                    <Input id="name" label="Full Name" value={form.name} onChange={(e) => setField('name', e.target.value)} required error={errors.name} />
                    <Input id="email" label="Email" type="email" value={form.email} onChange={(e) => setField('email', e.target.value)} required error={errors.email} />
                  </div>
                  <div className={styles.row}>
                    <Input id="phone" label="Phone" type="tel" value={form.phone} onChange={(e) => setField('phone', e.target.value)} />
                    <Input id="subject" label="Subject" value={form.subject} onChange={(e) => setField('subject', e.target.value)} required error={errors.subject} />
                  </div>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="message" className={styles.label}>
                      Message <span className={styles.required}>*</span>
                    </label>
                    <textarea
                      id="message"
                      className={`${styles.textarea} ${errors.message ? styles.textareaError : ''}`}
                      value={form.message}
                      onChange={(e) => setField('message', e.target.value)}
                      rows={6}
                      placeholder="Tell us how we can help..."
                    />
                    {errors.message && <span className={styles.errorText}>{errors.message}</span>}
                  </div>
                  <Button type="submit" fullWidth>
                    <Send size={16} /> Send Message
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
