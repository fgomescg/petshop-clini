
import { Component, ChangeDetectionStrategy, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataService } from '../../services/data.service';
import { Appointment } from '../../models';
import { TranslatePipe } from '../../pipes/translate.pipe';

type ReportType = 'daily' | 'monthly' | 'annual' | null;

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, TranslatePipe],
})
export class ReportsComponent {
  dataService = inject(DataService);
  
  reportType = signal<ReportType>(null);
  
  reportData = computed(() => {
    const type = this.reportType();
    if (!type) return null;

    const allAppointments = this.dataService.appointments();
    let filteredAppointments: Appointment[] = [];
    const now = new Date();
    
    if (type === 'daily') {
      const todayStr = now.toISOString().split('T')[0];
      filteredAppointments = allAppointments.filter(a => a.date === todayStr);
    } else if (type === 'monthly') {
      const currentMonth = now.getMonth();
      const currentYear = now.getFullYear();
      filteredAppointments = allAppointments.filter(a => {
        const aDate = new Date(a.date);
        return aDate.getMonth() === currentMonth && aDate.getFullYear() === currentYear;
      });
    } else if (type === 'annual') {
       const currentYear = now.getFullYear();
       filteredAppointments = allAppointments.filter(a => new Date(a.date).getFullYear() === currentYear);
    }
    
    const totalRevenue = filteredAppointments.reduce((sum, apt) => sum + apt.cost, 0);
    const totalAppointments = filteredAppointments.length;
    // Mock expenses
    const totalExpenses = totalRevenue * 0.4;

    return {
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Report`,
      appointments: filteredAppointments,
      totalRevenue,
      totalAppointments,
      totalExpenses,
      netProfit: totalRevenue - totalExpenses
    };
  });

  generateReport(type: ReportType): void {
    this.reportType.set(type);
  }
}
