
import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Client, Pet } from '../../models';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-clients',
  templateUrl: './clients.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
})
export class ClientsComponent {
  private dataService = inject(DataService);
  // Fix: Explicitly type `fb` as `FormBuilder` to resolve type inference issues.
  private fb: FormBuilder = inject(FormBuilder);

  clients = this.dataService.clients;

  isDetailsModalOpen = signal(false);
  isAddModalOpen = signal(false);
  selectedClient = signal<Client | null>(null);
  
  clientForm!: FormGroup;

  constructor() {
    this.initClientForm();
  }

  initClientForm(): void {
    this.clientForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      address: ['', Validators.required],
      pets: this.fb.array([this.createPetFormGroup()])
    });
  }

  createPetFormGroup(): FormGroup {
    return this.fb.group({
      name: ['', Validators.required],
      species: ['Dog', Validators.required],
      breed: ['', Validators.required],
      age: [0, [Validators.required, Validators.min(0)]],
      notes: ['']
    });
  }

  get pets(): FormArray {
    return this.clientForm.get('pets') as FormArray;
  }

  addPet(): void {
    this.pets.push(this.createPetFormGroup());
  }

  removePet(index: number): void {
    this.pets.removeAt(index);
  }

  viewClientDetails(client: Client): void {
    this.selectedClient.set(client);
    this.isDetailsModalOpen.set(true);
  }

  closeDetailsModal(): void {
    this.isDetailsModalOpen.set(false);
    this.selectedClient.set(null);
  }

  openAddModal(): void {
    this.initClientForm();
    this.isAddModalOpen.set(true);
  }

  closeAddModal(): void {
    this.isAddModalOpen.set(false);
  }

  onAddClientSubmit(): void {
    if (this.clientForm.invalid) {
      return;
    }

    const newClientData = this.clientForm.value;
    const petsWithIds: Pet[] = newClientData.pets.map((p: Omit<Pet, 'id'>, index: number) => ({ ...p, id: Date.now() + index }));
    
    this.dataService.addClient({ ...newClientData, pets: petsWithIds });
    this.closeAddModal();
  }
}
