import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/horoscope-page/horoscope-page').then((m) => m.HoroscopePage),
  },
];
