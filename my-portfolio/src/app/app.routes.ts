import { Routes } from '@angular/router';
import { PortfolioPage } from './pages/portfolio/portfolio';

export const routes: Routes = [
  {
    path: '',
    component: PortfolioPage,
    title: 'Abinash | IoT & Computer Vision',
  },
  { path: '**', redirectTo: '' },
];
