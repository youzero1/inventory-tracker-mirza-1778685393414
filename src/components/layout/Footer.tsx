import { Link } from 'react-router-dom';
import { Car, Phone, Mail, MapPin, Instagram, Twitter, Facebook } from 'lucide-react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <div className={styles.logo}>
            <Car size={24} color="var(--color-gold)" />
            <span className={styles.logoText}>Auto<span className={styles.logoAccent}>Elite</span></span>
          </div>
          <p className={styles.tagline}>
            Crafting extraordinary automotive experiences since 1998.
          </p>
          <div className={styles.social}>
            <a href="#" aria-label="Instagram" className={styles.socialLink}><Instagram size={18} /></a>
            <a href="#" aria-label="Twitter" className={styles.socialLink}><Twitter size={18} /></a>
            <a href="#" aria-label="Facebook" className={styles.socialLink}><Facebook size={18} /></a>
          </div>
        </div>

        <div className={styles.links}>
          <h4 className={styles.colTitle}>Navigation</h4>
          <Link to="/" className={styles.link}>Home</Link>
          <Link to="/cars" className={styles.link}>Vehicles</Link>
          <Link to="/contact" className={styles.link}>Contact</Link>
          <Link to="/admin" className={styles.link}>Admin Panel</Link>
        </div>

        <div className={styles.contact}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <a href="tel:+15551234567" className={styles.contactItem}>
            <Phone size={15} /><span>+1 (555) 123-4567</span>
          </a>
          <a href="mailto:info@autoelite.com" className={styles.contactItem}>
            <Mail size={15} /><span>info@autoelite.com</span>
          </a>
          <div className={styles.contactItem}>
            <MapPin size={15} /><span>1200 Elite Drive, Beverly Hills, CA 90210</span>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copyright}>
            &copy; {new Date().getFullYear()} AutoElite. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
