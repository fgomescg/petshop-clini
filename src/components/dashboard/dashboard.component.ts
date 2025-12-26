
import { Component, ChangeDetectionStrategy, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Appointment } from '../../models';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TranslatePipe],
})
export class DashboardComponent {
  dataService = inject(DataService);

  totalClients = computed(() => this.dataService.clients().length);
  lowStockItems = computed(() => this.dataService.inventory().filter(item => item.quantity <= item.reorderLevel).length);
  
  todaysAppointments = computed(() => {
    const today = new Date().toISOString().split('T')[0];
    return this.dataService.appointments()
      .filter(a => a.date === today)
      .sort((a,b) => a.time.localeCompare(b.time));
  });

  totalAppointments = computed(() => this.todaysAppointments().length);

  totalRevenueToday = computed(() => 
    this.todaysAppointments().reduce((sum, apt) => sum + apt.cost, 0)
  );

  getServiceIcon(service: Appointment['service']): string {
    switch (service) {
      case 'Consultation': return 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z';
      case 'Vaccination': return 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1';
      case 'Grooming': return 'M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l-3 3m5.657 5.657l-3 3M4.343 4.343l-3 3m5.657 5.657l-3 3M12 21a9 9 0 100-18 9 9 0 000 18z';
      case 'Bath & Tidy': return 'M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7.014A8.003 8.003 0 0112 3c1.398 0 2.743.57 3.714 1.543C18.5 7 19 10 19 12c2 0 2.969-.994 2.969-.994A8 8 0 0117.657 18.657z';
      default: return 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z';
    }
  }
}
