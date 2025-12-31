import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./components/landing-page/landing-page.component').then(m => m.LandingPageComponent) },
  { path: 'about', loadComponent: () => import('./components/about-page/about-page.component').then(m => m.AboutPageComponent) },
  { path: 's/:url', loadComponent: () => import('./components/shorten-url-page/shorten-url-page.component').then(m => m.ShortenUrlPageComponent) },
  { 
    path: 'register', 
    loadComponent: () => import('./components/register-page/register-page.component').then(m => m.RegisterPageComponent),
    canActivate: [authGuard],
    data: { publicPage: true }
  },
  { 
    path: 'login', 
    loadComponent: () => import('./components/login-page/login-page.component').then(m => m.LoginPageComponent),
    canActivate: [authGuard],
    data: { publicPage: true }
  },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./components/dashboard/dashboard-layout/dashboard-layout.component').then(m => m.DashboardLayoutComponent),
    canActivate: [authGuard],
    data: { publicPage: false }
  },
  { path: 'error', loadComponent: () => import('./components/error-page/error-page.component').then(m => m.ErrorPageComponent) },
  { path: '**', redirectTo: '/error' }
];
