import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  const isAuthenticated = authService.isAuthenticated();
  const isPublicPage = route.data['publicPage'] === true;
  
  if (isPublicPage && isAuthenticated) {
    router.navigate(['/dashboard']);
    return false;
  }
  
  if (!isPublicPage && !isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};
