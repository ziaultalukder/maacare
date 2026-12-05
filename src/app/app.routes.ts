import { Routes } from '@angular/router';
import { profileSetupGuard } from './core/guards/profile-setup.guard';

export const routes: Routes = [
  {
    path: 'onboarding',
    loadComponent: () =>
      import('./onboarding/onboarding.page')
        .then(m => m.OnboardingPage)
  },
  {
    path: 'tabs',
    canActivate: [profileSetupGuard],
    loadComponent: () =>
      import('./tabs/tabs.page').then(m => m.TabsPage),
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('./home/home.page').then(m => m.HomePage)
      },
      {
        path: 'baby',
        loadComponent: () =>
          import('./baby/baby.page').then(m => m.BabyPage)
      },
      {
        path: 'care',
        loadComponent: () =>
          import('./care/care.page').then(m => m.CarePage)
      },
      {
        path: 'more',
        loadComponent: () =>
          import('./more/more.page').then(m => m.MorePage)
      },
      {
        path: '',
        redirectTo: '/tabs/home',
        pathMatch: 'full'
      }
    ]
  },
  {
    path: '',
    redirectTo: '/tabs/home',
    pathMatch: 'full'
  }
];