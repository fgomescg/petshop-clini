
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'employee';
}

export interface Pet {
  id: number;
  name: string;
  species: 'Dog' | 'Cat' | 'Bird' | 'Other';
  breed: string;
  age: number;
  notes?: string;
}

export interface Client {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
  pets: Pet[];
}

export interface Appointment {
  id: number;
  clientId: number;
  petId: number;
  clientName: string;
  petName: string;
  date: string; // ISO string format
  time: string; // e.g., "09:00"
  service: 'Consultation' | 'Vaccination' | 'Grooming' | 'Bath & Tidy';
  notes?: string;
  cost: number;
}

export interface InventoryItem {
  id: number;
  name: string;
  category: 'Vaccine' | 'Medication' | 'Food' | 'Accessory';
  quantity: number;
  reorderLevel: number;
  price: number;
}
