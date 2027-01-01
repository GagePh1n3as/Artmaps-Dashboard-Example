import { Routes } from '@angular/router';
import { StatisticsComponent } from './components/statistics/statistics';

export const routes: Routes = [
  {
    path: 'statistics',
    component: StatisticsComponent
  },
  {
    path: '',
    redirectTo: 'statistics',
    pathMatch: 'full'
  }
];