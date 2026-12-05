import { inject } from '@angular/core';
import {
  CanActivateFn,
  Router
} from '@angular/router';

export const profileSetupGuard: CanActivateFn = () => {
  const router = inject(Router);
  const savedProfile = localStorage.getItem('maacare_profile');

  if (!savedProfile) {
    return router.createUrlTree(['/onboarding']);
  }

  try {
    const profile = JSON.parse(savedProfile);

    if (profile.motherName && profile.lmpDate) {
      return true;
    }
  } catch {
    localStorage.removeItem('maacare_profile');
  }

  return router.createUrlTree(['/onboarding']);
};