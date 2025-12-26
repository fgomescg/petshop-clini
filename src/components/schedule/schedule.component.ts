
import { Component, ChangeDetectionStrategy, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Appointment, Pet } from '../../models';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-schedule',
  templateUrl: './schedule.component.html',
  styles: [':host { height: 100%; display: flex; flex-direction: column; }'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule, TranslatePipe],
})
export class ScheduleComponent {
  dataService = inject(DataService);
  // Fix: Explicitly type `fb` as `FormBuilder` to resolve type inference issues.
  fb: FormBuilder = inject(FormBuilder);
  
  today = new Date();
  todayDateString = this.today.toISOString().split('T')[0];
  
  appointments = computed(() => 
    this.dataService.appointments().filter(a => a.date === this.todayDateString)
  );

  timeSlots = this.generateTimeSlots('08:00', '18:00', 30);
  
  isAddModalOpen = signal(false);
  appointmentForm!: FormGroup;
  clients = this.dataService.clients;
  availablePets = signal<Pet[]>([]);

  constructor() {
    this.initAppointmentForm();
    this.appointmentForm.get('clientId')?.valueChanges.subscribe(clientId => {
      if (clientId) {
        const selectedClient = this.clients().find(c => c.id === +clientId);
        this.availablePets.set(selectedClient ? selectedClient.pets : []);
      } else {
        this.availablePets.set([]);
      }
      this.appointmentForm.get('petId')?.reset();
    });
  }

  initAppointmentForm() {
    this.appointmentForm = this.fb.group({
      clientId: [null, Validators.required],
      petId: [{value: null, disabled: true}, Validators.required],
      service: ['Consultation', Validators.required],
      date: [this.todayDateString, Validators.required],
      time: ['', Validators.required],
      cost: [0, [Validators.required, Validators.min(0)]],
      notes: ['']
    });

    this.appointmentForm.get('clientId')?.valueChanges.subscribe(clientId => {
        const petControl = this.appointmentForm.get('petId');
        if (clientId) {
            petControl?.enable();
        } else {
            petControl?.disable();
        }
    });
  }

  openAddModal(): void {
    this.initAppointmentForm();
    this.availablePets.set([]);
    this.isAddModalOpen.set(true);
  }

  closeAddModal(): void {
    this.isAddModalOpen.set(false);
  }

  onAddAppointmentSubmit(): void {
    if (this.appointmentForm.invalid) {
      return;
    }

    const formValue = this.appointmentForm.value;
    const client = this.clients().find(c => c.id === +formValue.clientId);
    const pet = client?.pets.find(p => p.id === +formValue.petId);

    if (!client || !pet) return;

    const newAppointmentData = {
      ...formValue,
      clientName: client.name,
      petName: pet.name,
    };
    
    this.dataService.addAppointment(newAppointmentData);
    this.closeAddModal();
  }

  getAppointmentsForSlot(time: string): Appointment[] {
    return this.appointments().filter(a => a.time === time);
  }

  private generateTimeSlots(start: string, end: string, interval: number): string[] {
    const slots = [];
    let [hour, minute] = start.split(':').map(Number);
    const [endHour, endMinute] = end.split(':').map(Number);

    while (hour < endHour || (hour === endHour && minute < endMinute)) {
      slots.push(`${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`);
      minute += interval;
      if (minute >= 60) {
        hour++;
        minute %= 60;
      }
    }
    return slots;
  }
}
