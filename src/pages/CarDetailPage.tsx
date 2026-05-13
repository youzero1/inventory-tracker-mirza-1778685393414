import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Calendar, Gauge, Tag, Zap, Settings, Fuel } from 'lucide-react';
import { getCars } from '@/lib/storage';
import { formatPrice } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import styles from './CarDetailPage.module.css';

export default function CarDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const cars = getCars();
  const car = cars.find((c) => c.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!car) {
    return (
      <div className={styles.notFound}>
        <h2>Vehicle not found</h2>
        <Button onClick={() => navigate('/cars')}>Back to Listings</Button>
      </div>
    );
  }

  const images = car.images.length > 0
    ? car.images
    : ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80'];

  return (
    <div className={styles.page}>
      <div className="container">
        <button className={styles.back} onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back
        </button>

        <div className={styles.layout}>
          {/* Images */}
          <div className={styles.gallery}>
            <div className={styles.mainImage}>
              <img src={images[activeImage]} alt={car.name} />
            </div>
            {images.length > 1 && (
              <div className={styles.thumbnails}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    className={`${styles.thumb} ${i === activeImage ? styles.thumbActive : ''}`}
                    onClick={() => setActiveImage(i)}
                  >
                    <img src={img} alt={`${car.name} ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className={styles.info}>
            <div className={styles.badges}>
              <Badge variant={car.status === 'available' ? 'success' : 'error'}>
                {car.status}
              </Badge>
              {car.featured && <Badge variant="gold">Featured</Badge>}
              <Badge variant="category">{car.category}</Badge>
            </div>

            <h1 className={styles.name}>{car.name}</h1>
            <p className={styles.subtitle}>{car.brand} &bull; {car.model}</p>
            <p className={styles.price}>{formatPrice(Number(car.price))}</p>

            <p className={styles.description}>{car.description}</p>

            <div className={styles.specs}>
              <div className={styles.spec}>
                <Calendar size={16} />
                <span className={styles.specLabel}>Year</span>
                <span className={styles.specValue}>{car.year}</span>
              </div>
              <div className={styles.spec}>
                <Gauge size={16} />
                <span className={styles.specLabel}>Horsepower</span>
                <span className={styles.specValue}>{car.specs.horsepower}</span>
              </div>
              <div className={styles.spec}>
                <Zap size={16} />
                <span className={styles.specLabel}>Torque</span>
                <span className={styles.specValue}>{car.specs.torque}</span>
              </div>
              <div className={styles.spec}>
                <Settings size={16} />
                <span className={styles.specLabel}>Transmission</span>
                <span className={styles.specValue}>{car.specs.transmission}</span>
              </div>
              <div className={styles.spec}>
                <Fuel size={16} />
                <span className={styles.specLabel}>Fuel Type</span>
                <span className={styles.specValue}>{car.specs.fuelType}</span>
              </div>
              <div className={styles.spec}>
                <Tag size={16} />
                <span className={styles.specLabel}>Engine</span>
                <span className={styles.specValue}>{car.specs.engine}</span>
              </div>
            </div>

            <div className={styles.actions}>
              <Button size="lg" onClick={() => navigate('/contact')}>
                Inquire About This Vehicle
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate('/cars')}>
                View All Vehicles
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
