
import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { LoginComponent } from './components/login/login.component';
import { LayoutComponent } from './components/layout/layout.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ClientsComponent } from './components/clients/clients.component';
import { ScheduleComponent } from './components/schedule/schedule.component';
import { InventoryComponent } from './components/inventory/inventory.component';
import { ReportsComponent } from './components/reports/reports.component';

export const APP_ROUTES: Routes = [
  { path: 'login', component: LoginComponent },
  { 
    path: '', 
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, data: { titleKey: 'sidebar.dashboard' } },
      { path: 'clients', component: ClientsComponent, data: { titleKey: 'sidebar.clients' } },
      { path: 'schedule', component: ScheduleComponent, data: { titleKey: 'sidebar.schedule' } },
      { path: 'inventory', component: InventoryComponent, data: { titleKey: 'sidebar.inventory' } },
      { path: 'reports', component: ReportsComponent, data: { titleKey: 'sidebar.reports' } }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
