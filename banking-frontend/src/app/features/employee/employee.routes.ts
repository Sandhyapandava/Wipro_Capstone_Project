import { Routes } from '@angular/router';

export const EMPLOYEE_ROUTES: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/employee-dashboard.component').then(m => m.EmployeeDashboardComponent)
  },
  {
    path: 'customers',
    loadComponent: () => import('./customers/customers.component').then(m => m.CustomersComponent)
  },
  {
    path: 'accounts',
    loadComponent: () => import('./accounts/accounts.component').then(m => m.EmployeeAccountsComponent)
  },
  {
    path: 'payments',
    loadComponent: () => import('./payments/payments.component').then(m => m.EmployeePaymentsComponent)
  },
  {
    path: 'audit',
    loadComponent: () => import('./audit/audit.component').then(m => m.AuditComponent)
  }
];
