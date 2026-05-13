import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Car, MessageSquare, Save } from 'lucide-react';
import type { Car as CarType, CarCategory, CarStatus, Transmission, FuelType, ContactMessage } from '@/types';
import { getCars, saveCars, getContactMessages, deleteContactMessage } from '@/lib/storage';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './AdminPage.module.css';

const CATEGORIES: CarCategory[] = ['Sedan', 'SUV', 'Coupe', 'Convertible', 'Truck', 'Van', 'Sports', 'Luxury'];
const STATUSES: CarStatus[] = ['available', 'sold', 'reserved'];
const TRANSMISSIONS: Transmission[] = ['Automatic', 'Manual', 'CVT', 'DCT'];
const FUEL_TYPES: FuelType[] = ['Gasoline', 'Diesel', 'Electric', 'Hybrid', 'Plug-in Hybrid'];

type Tab = 'cars' | 'messages';

type CarFormData = {
  name: string;
  brand: string;
  model: string;
  year: string;
  price: string;
  category: CarCategory;
  status: CarStatus;
  featured: boolean;
  description: string;
  images: string;
  horsepower: string;
  torque: string;
  acceleration: string;
  topSpeed: string;
  fuelType: string;
  transmission: string;
  drivetrain: string;
  engine: string;
  seats: string;
};

const EMPTY_FORM: CarFormData = {
  name: '',
  brand: '',
  model: '',
  year: '',
  price: '',
  category: 'Sedan',
  status: 'available',
  featured: false,
  description: '',
  images: '',
  horsepower: '',
  torque: '',
  acceleration: '',
  topSpeed: '',
  fuelType: 'Gasoline',
  transmission: 'Automatic',
  drivetrain: '',
  engine: '',
  seats: '',
};

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('cars');
  const [cars, setCars] = useState<CarType[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CarFormData>(EMPTY_FORM);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setCars(getCars());
    setMessages(getContactMessages());
  }, []);

  function handleField(key: keyof CarFormData, value: string | boolean) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function openNew() {
    setForm(EMPTY_FORM);
    setEditingId(null);
    setShowForm(true);
  }

  function openEdit(car: CarType) {
    setForm({
      name: car.name,
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      category: car.category,
      status: car.status,
      featured: car.featured,
      description: car.description,
      images: car.images.join(','),
      horsepower: car.specs.horsepower,
      torque: car.specs.torque,
      acceleration: car.specs.acceleration,
      topSpeed: car.specs.topSpeed,
      fuelType: car.specs.fuelType,
      transmission: car.specs.transmission,
      drivetrain: car.specs.drivetrain,
      engine: car.specs.engine,
      seats: car.specs.seats,
    });
    setEditingId(car.id);
    setShowForm(true);
  }

  function handleSave() {
    const carData: CarType = {
      id: editingId ?? Date.now().toString(),
      name: form.name,
      brand: form.brand,
      model: form.model,
      year: form.year,
      price: form.price,
      category: form.category,
      status: form.status,
      featured: form.featured,
      description: form.description,
      images: form.images.split(',').map((s) => s.trim()).filter(Boolean),
      specs: {
        horsepower: form.horsepower,
        torque: form.torque,
        acceleration: form.acceleration,
        topSpeed: form.topSpeed,
        fuelType: form.fuelType,
        transmission: form.transmission,
        drivetrain: form.drivetrain,
        engine: form.engine,
        seats: form.seats,
      },
      createdAt: editingId
        ? (cars.find((c) => c.id === editingId)?.createdAt ?? new Date().toISOString())
        : new Date().toISOString(),
    };

    let updated: CarType[];
    if (editingId) {
      updated = cars.map((c) => (c.id === editingId ? carData : c));
    } else {
      updated = [...cars, carData];
    }
    saveCars(updated);
    setCars(updated);
    setShowForm(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleDelete(id: string) {
    if (!confirm('Delete this vehicle?')) return;
    const updated = cars.filter((c) => c.id !== id);
    saveCars(updated);
    setCars(updated);
  }

  function handleDeleteMessage(id: string) {
    deleteContactMessage(id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
  }

  const selectClass = {
    background: 'var(--color-bg-tertiary)',
    border: '1px solid var(--color-border-light)',
    borderRadius: 'var(--radius-sm)',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--text-sm)',
    padding: '11px 14px',
    width: '100%',
    outline: 'none',
  } as React.CSSProperties;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--color-border)', padding: '20px 0' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700 }}>Admin Panel</h1>
          {saved && <span style={{ color: 'var(--color-success)', fontSize: 'var(--text-sm)' }}>✓ Saved</span>}
        </div>
      </div>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        {/* Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--color-border)' }}>
          <button
            onClick={() => setTab('cars')}
            style={{
              paddingBottom: '12px',
              borderBottom: tab === 'cars' ? '2px solid var(--color-gold)' : '2px solid transparent',
              color: tab === 'cars' ? 'var(--color-gold)' : 'var(--color-text-secondary)',
              display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-sm)',
            }}
          >
            <Car size={16} /> Vehicles ({cars.length})
          </button>
          <button
            onClick={() => setTab('messages')}
            style={{
              paddingBottom: '12px',
              borderBottom: tab === 'messages' ? '2px solid var(--color-gold)' : '2px solid transparent',
              color: tab === 'messages' ? 'var(--color-gold)' : 'var(--color-text-secondary)',
              display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', cursor: 'pointer', fontSize: 'var(--text-sm)',
            }}
          >
            <MessageSquare size={16} /> Messages ({messages.length})
          </button>
        </div>

        {tab === 'cars' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
              <Button onClick={openNew} size="sm">
                <Plus size={16} /> Add Vehicle
              </Button>
            </div>

            {/* Car list */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cars.map((car) => (
                <div key={car.id} style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {car.images[0] && (
                      <img src={car.images[0]} alt={car.name} style={{ width: 80, height: 55, objectFit: 'cover', borderRadius: 'var(--radius-sm)' }} />
                    )}
                    <div>
                      <p style={{ fontWeight: 600, marginBottom: 2 }}>{car.name}</p>
                      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>{car.brand} · {car.category} · {car.status}</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button variant="secondary" size="sm" onClick={() => openEdit(car)}><Pencil size={14} /></Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(car.id)}><Trash2 size={14} /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'messages' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.length === 0 && <p style={{ color: 'var(--color-text-muted)' }}>No messages yet.</p>}
            {messages.map((msg) => (
              <div key={msg.id} style={{ background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <strong>{msg.name}</strong>
                  <Button variant="danger" size="sm" onClick={() => handleDeleteMessage(msg.id)}><Trash2 size={14} /></Button>
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>{msg.email} · {msg.phone}</p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}><strong>Subject:</strong> {msg.subject}</p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>{msg.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 200, overflowY: 'auto', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '2rem 1rem' }}>
          <div style={{ background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '2rem', width: '100%', maxWidth: 720 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', fontWeight: 700 }}>{editingId ? 'Edit Vehicle' : 'Add Vehicle'}</h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}><X size={20} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <Input id="name" label="Name" value={form.name} onChange={(e) => handleField('name', e.target.value)} required />
              <Input id="brand" label="Brand" value={form.brand} onChange={(e) => handleField('brand', e.target.value)} required />
              <Input id="model" label="Model" value={form.model} onChange={(e) => handleField('model', e.target.value)} required />
              <Input id="year" label="Year" value={form.year} onChange={(e) => handleField('year', e.target.value)} required />
              <Input id="price" label="Price (USD)" value={form.price} onChange={(e) => handleField('price', e.target.value)} required />

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Category</label>
                <select style={selectClass} value={form.category} onChange={(e) => handleField('category', e.target.value)}>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Status</label>
                <select style={selectClass} value={form.status} onChange={(e) => handleField('status', e.target.value)}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Transmission</label>
                <select style={selectClass} value={form.transmission} onChange={(e) => handleField('transmission', e.target.value)}>
                  {TRANSMISSIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Fuel Type</label>
                <select style={selectClass} value={form.fuelType} onChange={(e) => handleField('fuelType', e.target.value)}>
                  {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8, paddingTop: 20 }}>
                <input type="checkbox" id="featured" checked={form.featured} onChange={(e) => handleField('featured', e.target.checked)} />
                <label htmlFor="featured" style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Featured</label>
              </div>

              <Input id="horsepower" label="Horsepower" value={form.horsepower} onChange={(e) => handleField('horsepower', e.target.value)} />
              <Input id="torque" label="Torque" value={form.torque} onChange={(e) => handleField('torque', e.target.value)} />
              <Input id="acceleration" label="0-60 mph" value={form.acceleration} onChange={(e) => handleField('acceleration', e.target.value)} />
              <Input id="topSpeed" label="Top Speed" value={form.topSpeed} onChange={(e) => handleField('topSpeed', e.target.value)} />
              <Input id="drivetrain" label="Drivetrain" value={form.drivetrain} onChange={(e) => handleField('drivetrain', e.target.value)} />
              <Input id="engine" label="Engine" value={form.engine} onChange={(e) => handleField('engine', e.target.value)} />
              <Input id="seats" label="Seats" value={form.seats} onChange={(e) => handleField('seats', e.target.value)} />

              <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Image URLs (comma-separated)</label>
                <input
                  style={selectClass}
                  value={form.images}
                  onChange={(e) => handleField('images', e.target.value)}
                  placeholder="https://..., https://..."
                />
              </div>

              <div style={{ gridColumn: '1 / -1', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <label style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)' }}>Description</label>
                <textarea
                  style={{ ...selectClass, resize: 'vertical', minHeight: 80 }}
                  value={form.description}
                  onChange={(e) => handleField('description', e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
              <Button variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button onClick={handleSave}><Save size={16} /> Save</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
