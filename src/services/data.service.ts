
import { Injectable, signal } from '@angular/core';
import { Client, Pet, Appointment, InventoryItem } from '../models';

const MOCK_CLIENTS: Client[] = [
    { id: 1, name: 'Alice Johnson', phone: '555-0101', email: 'alice.j@email.com', address: '123 Maple St', pets: [
        { id: 1, name: 'Buddy', species: 'Dog', breed: 'Golden Retriever', age: 5, notes: 'Loves fetch' },
        { id: 2, name: 'Lucy', species: 'Cat', breed: 'Siamese', age: 3, notes: 'A bit shy' }
    ]},
    { id: 2, name: 'Bob Williams', phone: '555-0102', email: 'bob.w@email.com', address: '456 Oak Ave', pets: [
        { id: 3, name: 'Max', species: 'Dog', breed: 'German Shepherd', age: 7 }
    ]},
    { id: 3, name: 'Charlie Brown', phone: '555-0103', email: 'charlie.b@email.com', address: '789 Pine Ln', pets: [
        { id: 4, name: 'Snoopy', species: 'Dog', breed: 'Beagle', age: 6, notes: 'Very imaginative' }
    ]}
];

const MOCK_APPOINTMENTS: Appointment[] = [
    { id: 1, clientId: 1, petId: 1, clientName: 'Alice Johnson', petName: 'Buddy', date: new Date().toISOString().split('T')[0], time: '10:00', service: 'Grooming', cost: 75.00 },
    { id: 2, clientId: 2, petId: 3, clientName: 'Bob Williams', petName: 'Max', date: new Date().toISOString().split('T')[0], time: '11:30', service: 'Consultation', cost: 50.00 },
    { id: 3, clientId: 1, petId: 2, clientName: 'Alice Johnson', petName: 'Lucy', date: new Date(Date.now() + 86400000).toISOString().split('T')[0], time: '14:00', service: 'Vaccination', cost: 60.00 }
];

const MOCK_INVENTORY: InventoryItem[] = [
    { id: 1, name: 'Rabies Vaccine', category: 'Vaccine', quantity: 25, reorderLevel: 10, price: 20.00 },
    { id: 2, name: 'Flea & Tick Medication', category: 'Medication', quantity: 8, reorderLevel: 15, price: 35.00 },
    { id: 3, name: 'Premium Dog Food (15kg)', category: 'Food', quantity: 30, reorderLevel: 20, price: 65.00 },
    { id: 4, name: 'Squeaky Toy', category: 'Accessory', quantity: 50, reorderLevel: 25, price: 10.00 }
];

@Injectable({
  providedIn: 'root'
})
export class DataService {
    clients = signal<Client[]>(MOCK_CLIENTS);
    appointments = signal<Appointment[]>(MOCK_APPOINTMENTS);
    inventory = signal<InventoryItem[]>(MOCK_INVENTORY);

    addClient(clientData: Omit<Client, 'id'>): void {
        const newId = Math.max(...this.clients().map(c => c.id), 0) + 1;
        const newClient: Client = { ...clientData, id: newId };
        this.clients.update(clients => [...clients, newClient]);
    }

    addAppointment(appointmentData: Omit<Appointment, 'id'>): void {
        const newId = Math.max(...this.appointments().map(a => a.id), 0) + 1;
        const newAppointment: Appointment = { ...appointmentData, id: newId };
        this.appointments.update(appointments => [...appointments, newAppointment].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime() || a.time.localeCompare(b.time)));
    }

    addInventoryItem(itemData: Omit<InventoryItem, 'id'>): void {
        const newId = Math.max(...this.inventory().map(i => i.id), 0) + 1;
        const newItem: InventoryItem = { ...itemData, id: newId };
        this.inventory.update(inventory => [...inventory, newItem]);
    }
}
