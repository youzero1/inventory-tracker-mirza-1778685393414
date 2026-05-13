import type { Car } from '@/types';
import CarCard from './CarCard';
import styles from './CarGrid.module.css';

type CarGridProps = {
  cars: Car[];
  emptyMessage?: string;
};

export default function CarGrid({ cars, emptyMessage = 'No vehicles found.' }: CarGridProps) {
  if (cars.length === 0) {
    return (
      <div className={styles.empty}>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  );
}
