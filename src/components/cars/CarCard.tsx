import { Link } from 'react-router-dom';
import { Gauge, Calendar, Tag } from 'lucide-react';
import type { Car } from '@/types';
import { formatPrice } from '@/lib/utils';
import Badge from '@/components/ui/Badge';
import styles from './CarCard.module.css';

type CarCardProps = {
  car: Car;
};

export default function CarCard({ car }: CarCardProps) {
  const primaryImage = car.images[0] || 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80';

  return (
    <Link to={`/cars/${car.id}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={primaryImage}
          alt={car.name}
          className={styles.image}
          loading="lazy"
        />
        <div className={styles.overlay} />
        <div className={styles.badges}>
          <Badge variant={car.status === 'available' ? 'success' : 'error'}>
            {car.status}
          </Badge>
          {car.featured && <Badge variant="gold">Featured</Badge>}
        </div>
        <Badge variant="category" className={styles.categoryBadge}>
          {car.category}
        </Badge>
      </div>

      <div className={styles.body}>
        <div className={styles.header}>
          <h3 className={styles.name}>{car.name}</h3>
          <span className={styles.price}>{formatPrice(Number(car.price))}</span>
        </div>
        <p className={styles.brand}>{car.brand} &bull; {car.model}</p>

        <div className={styles.specs}>
          <span className={styles.spec}>
            <Calendar size={13} />{car.year}
          </span>
          <span className={styles.spec}>
            <Gauge size={13} />{car.specs.horsepower}
          </span>
          <span className={styles.spec}>
            <Tag size={13} />{car.specs.fuelType}
          </span>
        </div>
      </div>
    </Link>
  );
}
