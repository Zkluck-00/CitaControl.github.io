import { inject } from '@angular/core';
import { ActivatedRouteSnapshot, Router, Routes } from '@angular/router';
import { AuthService } from './services/auth.service';
import { RolUsuario } from './models/usuario.model';

const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.estaAutenticado() || router.createUrlTree(['/login']);
};

const roleGuard = (route: ActivatedRouteSnapshot) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const roles = (route.data?.['roles'] ?? []) as RolUsuario[];
  return roles.length === 0 || auth.tieneRol(roles) || router.createUrlTree([auth.obtenerRutaInicial()]);
};

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./components/login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./components/layout/layout.component').then((m) => m.LayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard.component').then((m) => m.DashboardComponent) },
      {
        path: 'recepcion',
        canActivate: [roleGuard],
        data: { roles: ['RECEPCION', 'ADMIN'] },
        loadComponent: () => import('./components/recepcion-panel/recepcion-panel.component').then((m) => m.RecepcionPanelComponent),
      },
      {
        path: 'medico',
        canActivate: [roleGuard],
        data: { roles: ['MEDICO', 'ADMIN'] },
        loadComponent: () => import('./components/medico-panel/medico-panel.component').then((m) => m.MedicoPanelComponent),
      },
      {
        path: 'admin',
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] },
        loadComponent: () => import('./components/admin-panel/admin-panel.component').then((m) => m.AdminPanelComponent),
      },
      {
        path: 'registro',
        canActivate: [roleGuard],
        data: { roles: ['RECEPCION', 'ADMIN'] },
        loadComponent: () => import('./components/patient-form/patient-form.component').then((m) => m.PatientFormComponent),
      },
      {
        path: 'registro/:id',
        canActivate: [roleGuard],
        data: { roles: ['RECEPCION', 'ADMIN'] },
        loadComponent: () => import('./components/patient-form/patient-form.component').then((m) => m.PatientFormComponent),
      },
      {
        path: 'formulario/:id',
        canActivate: [roleGuard],
        data: { roles: ['RECEPCION', 'ADMIN'] },
        loadComponent: () => import('./components/patient-form/patient-form.component').then((m) => m.PatientFormComponent),
      },
      {
        path: 'buscar',
        canActivate: [roleGuard],
        data: { roles: ['RECEPCION', 'ADMIN'] },
        loadComponent: () => import('./components/patient-search/patient-search.component').then((m) => m.PatientSearchComponent),
      },
      {
        path: 'historial',
        canActivate: [roleGuard],
        data: { roles: ['MEDICO', 'ADMIN'] },
        loadComponent: () => import('./components/patient-history/patient-history.component').then((m) => m.PatientHistoryComponent),
      },
      { path: 'lista', redirectTo: 'historial', pathMatch: 'full' },
      {
        path: 'reportes',
        canActivate: [roleGuard],
        data: { roles: ['ADMIN'] },
        loadComponent: () => import('./components/reports/reports.component').then((m) => m.ReportsComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
