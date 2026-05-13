import type { Car, ContactMessage } from '@/types';

const CARS_KEY = 'autoelite_cars';
const MESSAGES_KEY = 'autoelite_messages';

const DEFAULT_CARS: Car[] = [
  {
    id: '1',
    name: 'Phantom Series X',
    brand: 'AutoElite',
    model: 'Phantom X',
    year: '2024',
    price: '285000',
    category: 'Luxury',
    status: 'available',
    featured: true,
    description: 'The pinnacle of luxury motoring. Hand-crafted interior with the finest materials.',
    specs: {
      horsepower: '563 hp',
      torque: '664 lb-ft',
      acceleration: '4.1s 0-60',
      topSpeed: '155 mph',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      drivetrain: 'AWD',
      engine: '6.75L V12',
      seats: '4',
    },
    images: ['https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    name: 'Venom GT Sport',
    brand: 'AutoElite',
    model: 'Venom GT',
    year: '2024',
    price: '195000',
    category: 'Sports',
    status: 'available',
    featured: true,
    description: 'Raw power meets precision engineering in this hand-built supercar.',
    specs: {
      horsepower: '1244 hp',
      torque: '1155 lb-ft',
      acceleration: '2.4s 0-60',
      topSpeed: '270 mph',
      fuelType: 'Gasoline',
      transmission: 'Manual',
      drivetrain: 'RWD',
      engine: '7.0L Twin-Turbo V8',
      seats: '2',
    },
    images: ['https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&q=80'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    name: 'Apex SUV Premier',
    brand: 'AutoElite',
    model: 'Apex SUV',
    year: '2023',
    price: '125000',
    category: 'SUV',
    status: 'available',
    featured: false,
    description: 'Commanding presence with uncompromising luxury and capability.',
    specs: {
      horsepower: '416 hp',
      torque: '450 lb-ft',
      acceleration: '5.2s 0-60',
      topSpeed: '140 mph',
      fuelType: 'Hybrid',
      transmission: 'Automatic',
      drivetrain: 'AWD',
      engine: '3.5L V6 Hybrid',
      seats: '7',
    },
    images: ['https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    name: 'Electra Coupe EV',
    brand: 'AutoElite',
    model: 'Electra',
    year: '2024',
    price: '165000',
    category: 'Coupe',
    status: 'reserved',
    featured: true,
    description: 'The future of performance. Zero emissions, unlimited excitement.',
    specs: {
      horsepower: '750 hp',
      torque: '900 lb-ft',
      acceleration: '2.9s 0-60',
      topSpeed: '200 mph',
      fuelType: 'Electric',
      transmission: 'Automatic',
      drivetrain: 'AWD',
      engine: 'Dual Electric Motors',
      seats: '4',
    },
    images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    name: 'Continental Sedan',
    brand: 'AutoElite',
    model: 'Continental',
    year: '2023',
    price: '95000',
    category: 'Sedan',
    status: 'available',
    featured: false,
    description: 'Effortless elegance for the discerning executive.',
    specs: {
      horsepower: '335 hp',
      torque: '369 lb-ft',
      acceleration: '5.6s 0-60',
      topSpeed: '155 mph',
      fuelType: 'Gasoline',
      transmission: 'Automatic',
      drivetrain: 'RWD',
      engine: '3.0L I6 Turbocharged',
      seats: '5',
    },
    images: ['https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80'],
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    name: 'Cascada Convertible',
    brand: 'AutoElite',
    model: 'Cascada',
    year: '2024',
    price: '145000',
    category: 'Convertible',
    status: 'sold',
    featured: false,
    description: 'Open-air luxury that redefines the art of driving pleasure.',
    specs: {
      horsepower: '456 hp',
      torque: '516 lb-ft',
      acceleration: '4.5s 0-60',
      topSpeed: '180 mph',
      fuelType: 'Gasoline',
      transmission: 'DCT',
      drivetrain: 'RWD',
      engine: '4.0L V8 Twin-Turbo',
      seats: '2',
    },
    images: ['https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80'],
    createdAt: new Date().toISOString(),
  },
];

export function getCars(): Car[] {
  try {
    const stored = localStorage.getItem(CARS_KEY);
    if (stored) return JSON.parse(stored) as Car[];
  } catch {
    // ignore
  }
  return DEFAULT_CARS;
}

export function saveCars(cars: Car[]): void {
  localStorage.setItem(CARS_KEY, JSON.stringify(cars));
}

export function getCarById(id: string): Car | undefined {
  return getCars().find((c) => c.id === id);
}

export function addCar(car: Car): void {
  const cars = getCars();
  saveCars([...cars, car]);
}

export function updateCar(updated: Car): void {
  const cars = getCars().map((c) => (c.id === updated.id ? updated : c));
  saveCars(cars);
}

export function deleteCar(id: string): void {
  const cars = getCars().filter((c) => c.id !== id);
  saveCars(cars);
}

export function getContactMessages(): ContactMessage[] {
  try {
    const stored = localStorage.getItem(MESSAGES_KEY);
    if (stored) return JSON.parse(stored) as ContactMessage[];
  } catch {
    // ignore
  }
  return [];
}

export function saveContactSubmission(message: Omit<ContactMessage, 'id' | 'createdAt'>): void {
  const messages = getContactMessages();
  const newMessage: ContactMessage = {
    ...message,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
  };
  localStorage.setItem(MESSAGES_KEY, JSON.stringify([...messages, newMessage]));
}

export function deleteContactMessage(id: string): void {
  const messages = getContactMessages().filter((m) => m.id !== id);
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages));
}
