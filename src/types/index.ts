export type CarStatus = 'available' | 'sold' | 'reserved';
export type CarCategory = 'Sedan' | 'SUV' | 'Coupe' | 'Convertible' | 'Truck' | 'Van' | 'Sports' | 'Luxury';
export type Transmission = 'Automatic' | 'Manual' | 'CVT' | 'DCT';
export type FuelType = 'Gasoline' | 'Diesel' | 'Electric' | 'Hybrid' | 'Plug-in Hybrid';

export interface CarSpecs {
  horsepower: string;
  torque: string;
  acceleration: string;
  topSpeed: string;
  fuelType: string;
  transmission: string;
  drivetrain: string;
  engine: string;
  seats: string;
}

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: string;
  price: string;
  category: CarCategory;
  status: CarStatus;
  featured: boolean;
  description: string;
  specs: CarSpecs;
  images: string[];
  createdAt: string;
}

export interface CarFilters {
  search: string;
  category: string;
  status: string;
  minPrice: string;
  maxPrice: string;
  brand: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  carId?: string;
  createdAt: string;
}
