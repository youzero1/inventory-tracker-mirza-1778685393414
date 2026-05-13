import { useState, useEffect, useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { Car, CarFilters } from '@/types';
import { getCars } from '@/lib/storage';
import CarGrid from '@/components/cars/CarGrid';
import Button from '@/components/ui/Button';
import styles from './ListingsPage.module.css';

export default function ListingsPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [filters, setFilters] = useState<CarFilters>({
    search: '',
    category: '',
    status: '',
    minPrice: '',
    maxPrice: '',
    brand: '',
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setCars(getCars());
  }, []);

  function setFilter(key: keyof CarFilters, value: string) {
    setFilters((prev: CarFilters) => ({ ...prev, [key]: value }));
  }

  function clearFilters() {
    setFilters({ search: '', category: '', status: '', minPrice: '', maxPrice: '', brand: '' });
  }

  const categories = useMemo(() => [...new Set(cars.map((c) => c.category))], [cars]);
  const brands = useMemo(() => [...new Set(cars.map((c) => c.brand))], [cars]);

  const filtered = useMemo(() => {
    return cars.filter((car) => {
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (!car.name.toLowerCase().includes(q) && !car.brand.toLowerCase().includes(q) && !car.model.toLowerCase().includes(q)) return false;
      }
      if (filters.category && car.category !== filters.category) return false;
      if (filters.status && car.status !== filters.status) return false;
      if (filters.brand && car.brand !== filters.brand) return false;
      if (filters.minPrice) {
        const min = parseFloat(filters.minPrice);
        const price = parseFloat(car.price);
        if (!isNaN(min) && !isNaN(price) && price < min) return false;
      }
      if (filters.maxPrice) {
        const max = parseFloat(filters.maxPrice);
        const price = parseFloat(car.price);
        if (!isNaN(max) && !isNaN(price) && price > max) return false;
      }
      return true;
    });
  }, [cars, filters]);

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className="container">
          <p className={styles.heroLabel}>Our Collection</p>
          <h1 className={styles.heroTitle}>Premium Vehicles</h1>
        </div>
      </section>

      <section className={styles.body}>
        <div className="container">
          {/* Search bar */}
          <div className={styles.searchRow}>
            <div className={styles.searchWrap}>
              <Search size={18} className={styles.searchIcon} />
              <input
                className={styles.searchInput}
                placeholder="Search by name, brand, model..."
                value={filters.search}
                onChange={(e) => setFilter('search', e.target.value)}
              />
            </div>
            <Button variant="secondary" size="sm" onClick={() => setShowFilters((v) => !v)}>
              <SlidersHorizontal size={16} /> Filters
            </Button>
            {hasFilters && (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X size={14} /> Clear
              </Button>
            )}
          </div>

          {/* Filters */}
          {showFilters && (
            <div className={styles.filters}>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Category</label>
                <select className={styles.filterSelect} value={filters.category} onChange={(e) => setFilter('category', e.target.value)}>
                  <option value="">All</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Status</label>
                <select className={styles.filterSelect} value={filters.status} onChange={(e) => setFilter('status', e.target.value)}>
                  <option value="">All</option>
                  <option value="available">Available</option>
                  <option value="sold">Sold</option>
                  <option value="reserved">Reserved</option>
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Brand</label>
                <select className={styles.filterSelect} value={filters.brand} onChange={(e) => setFilter('brand', e.target.value)}>
                  <option value="">All</option>
                  {brands.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Min Price</label>
                <input className={styles.filterSelect} type="number" placeholder="0" value={filters.minPrice} onChange={(e) => setFilter('minPrice', e.target.value)} />
              </div>
              <div className={styles.filterGroup}>
                <label className={styles.filterLabel}>Max Price</label>
                <input className={styles.filterSelect} type="number" placeholder="Any" value={filters.maxPrice} onChange={(e) => setFilter('maxPrice', e.target.value)} />
              </div>
            </div>
          )}

          <p className={styles.count}>{filtered.length} vehicle{filtered.length !== 1 ? 's' : ''} found</p>
          <CarGrid cars={filtered} emptyMessage="No vehicles match your filters." />
        </div>
      </section>
    </div>
  );
}
