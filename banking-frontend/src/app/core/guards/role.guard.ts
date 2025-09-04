import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { UserRole } from '../models/user.model';

export const roleGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const user = authService.getCurrentUser();
  if (!user) {
    router.navigate(['/auth/login']);
    return false;
  }

  // Get the required roles from the route data
  const route = router.routerState.snapshot.root;
  const requiredRoles = route.data?.['roles'] as UserRole[];

  if (!requiredRoles || requiredRoles.includes(user.role)) {
    return true;
  }

  // Redirect based on user role
  switch (user.role) {
    case UserRole.CUSTOMER:
      router.navigate(['/customer/dashboard']);
      break;
    case UserRole.EMPLOYEE:
      router.navigate(['/employee/dashboard']);
      break;
    case UserRole.ADMIN:
      router.navigate(['/admin/dashboard']);
      break;
    default:
      router.navigate(['/auth/login']);
  }

  return false;
};
