import { Routes } from '@angular/router';
import { InsertClientComponent } from './components/insert-client/insert-client';
import { StatsComponent } from './components/stats/stats';

export const routes: Routes = [
  { path: 'insert', component: InsertClientComponent },
  { path: 'stats', component: StatsComponent },
  { path: '', redirectTo: 'insert', pathMatch: 'full' }
];