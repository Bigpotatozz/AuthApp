import { inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const matSnackbar = inject(MatSnackBar);

  if (inject(Auth).isLoggedIn()) {
    return true;
  }

  matSnackbar.open('No has iniciado sesion', 'OK', {
    duration: 3000,
  });
  inject(Router).navigate(['/']);
  return false;
};
