import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent
      )
  },

  
  // {
  //   path: 'plans',
  //   loadComponent: () =>
  //     import('./pages/plans/plans.component').then(
  //       (m) => m.PlansComponent
  //     )
  // },
  // {
  //   path: 'analytics',
  //   loadComponent: () =>
  //       import ('./pages/analytics/analytics.component').then(
  //         (m) => m.AnalyticsComponent
  //       )
  // },
  // {
  //   path: 'statistics',
  //   loadComponent: () =>
  //     import ('./pages/statistics/statistics.component').then(
  //       (m) => m.StatisticsComponent
  //     )
  // },


  {
    path: '**',
    redirectTo: '',
  },
];
