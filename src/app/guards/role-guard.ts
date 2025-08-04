import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';
import { MatSnackBar } from '@angular/material/snack-bar';

export const roleGuard: CanActivateFn = (route, state) => {
  const roles = route.data['roles'] as string[];
  const authService = inject(Auth);
  const matSnackbar = inject(MatSnackBar);
  const router = inject(Router);

  const userRoles = authService.getRoles();

  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);

    matSnackbar.open('No has iniciado sesion', 'OK', {
      duration: 5000,
    });

    return false;
  }

  if (roles.some((role) => userRoles?.includes(role))) return true;

  router.navigate(['/']);

  matSnackbar.open('No tienes los permisos necesarios', 'OK', {
    duration: 5000,
  });

  return false;
};
