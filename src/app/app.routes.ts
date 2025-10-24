import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: DashboardComponent },
    {
        path: 'investments',
        loadComponent: () =>
            import('./features/investments/investment-form.component').then(c => c.InvestmentFormComponent),
    },
    {
        path: 'reports',
        loadComponent: () =>
            import('./features/reports/report.component').then(c => c.ReportComponent),
    },
    { path: '**', redirectTo: 'dashboard' },
];
