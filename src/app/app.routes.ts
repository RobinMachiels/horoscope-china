import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'horoscope',
    pathMatch: 'full',
  },
  {
    path: 'horoscope',
    loadComponent: () =>
      import('./pages/horoscope-page/horoscope-page').then((m) => m.HoroscopePage),
  },
  {
    path: 'weather',
    loadComponent: () =>
      import('./pages/weather/weather').then((m) => m.Weather),
  },
];
