import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Award, Clock, Headphones } from 'lucide-react';
import { getCars } from '@/lib/storage';
import CarGrid from '@/components/cars/CarGrid';
import Button from '@/components/ui/Button';
import styles from './HomePage.module.css';

const FEATURES = [
  { icon: <Shield size={22} />, title: 'Certified Pre-Owned', desc: 'Every vehicle undergoes a rigorous 150-point inspection before joining our collection.' },
  { icon: <Award size={22} />, title: 'Award-Winning Service', desc: 'Recognized 5 years running for excellence in luxury automotive retail.' },
  { icon: <Clock size={22} />, title: 'Concierge Experience', desc: 'From first inquiry to delivery, our team ensures a seamless, white-glove experience.' },
  { icon: <Headphones size={22} />, title: '24/7 Support', desc: 'Our dedicated support team is available around the clock for any assistance.' },
];

const CATEGORIES = [
  { icon: '🏎️', name: 'Coupe', filter: 'Coupe' },
  { icon: '🚗', name: 'Sedan', filter: 'Sedan' },
  { icon: '🚙', name: 'SUV', filter: 'SUV' },
  { icon: '🛻', name: 'Truck', filter: 'Truck' },
  { icon: '🚐', name: 'Van', filter: 'Van' },
  { icon: '🚘', name: 'Convertible', filter: 'Convertible' },
];

export default function HomePage() {
  const allCars = getCars();
  const featuredCars = useMemo(() => allCars.filter((c) => c.featured).slice(0, 6), [allCars]);
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allCars.forEach((c) => { counts[c.category] = (counts[c.category] || 0) + 1; });
    return counts;
  }, [allCars]);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={`container ${styles.heroContent}`}>
          <p className={styles.heroEyebrow}>Welcome to AutoElite</p>
          <h1 className={styles.heroTitle}>
            Drive the
            <span className={styles.heroAccent}>Extraordinary</span>
          </h1>
          <p className={styles.heroDesc}>
            Discover a curated collection of the world's most exclusive vehicles.
            Unrivaled quality. Uncompromising luxury.
          </p>
          <div className={styles.heroCta}>
            <Link to="/cars"><Button size="lg">Browse Collection</Button></Link>
            <Link to="/contact"><Button size="lg" variant="outline">Contact Us</Button></Link>
          </div>
        </div>

        <div className={styles.heroStats}>
          <div className="container">
            <div className={styles.statsRow}>
              <div className={styles.stat}>
                <div className={styles.statNum}>{allCars.length}+</div>
                <div className={styles.statLabel}>Vehicles</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>25+</div>
                <div className={styles.statLabel}>Brands</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statNum}>15K+</div>
                <div className={styles.statLabel}>Happy Clients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className={styles.featured}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>Hand-Picked</p>
              <h2 className={styles.sectionTitle}>Featured Vehicles</h2>
            </div>
            <Link to="/cars"><Button variant="outline" size="sm">View All</Button></Link>
          </div>
          <CarGrid cars={featuredCars} emptyMessage="No featured vehicles at this time." />
        </div>
      </section>

      {/* Categories */}
      <section className={styles.categories}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>Browse By Type</p>
              <h2 className={styles.sectionTitle}>Vehicle Categories</h2>
            </div>
          </div>
          <div className={styles.categoryGrid}>
            {CATEGORIES.map((cat) => (
              <Link key={cat.filter} to={`/cars?category=${cat.filter}`} className={styles.categoryCard}>
                <span className={styles.categoryIcon}>{cat.icon}</span>
                <span className={styles.categoryName}>{cat.name}</span>
                <span className={styles.categoryCount}>{categoryCounts[cat.filter] || 0} vehicles</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className={styles.whyUs}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.sectionEyebrow}>Why AutoElite</p>
              <h2 className={styles.sectionTitle}>The AutoElite Difference</h2>
            </div>
          </div>
          <div className={styles.featureGrid}>
            {FEATURES.map((f) => (
              <div key={f.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>{f.icon}</div>
                <h3 className={styles.featureTitle}>{f.title}</h3>
                <p className={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaBanner}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Ready to Find Your Dream Car?</h2>
          <p className={styles.ctaDesc}>Our experts are standing by to help you find the perfect vehicle.</p>
          <div className={styles.ctaButtons}>
            <Link to="/cars"><Button size="lg">Browse Inventory</Button></Link>
            <Link to="/contact"><Button size="lg" variant="secondary">Get in Touch</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
