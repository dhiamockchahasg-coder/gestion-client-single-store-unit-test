import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ClientStore } from '../../store/client.store';

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [DecimalPipe],
  template: `
    <h2>Tableau de Bord</h2>
    <div class="stats-grid">
      <div class="stat-item">
        <h3>Total Clients</h3>
        <p>{{ store.total() }}</p>
      </div>
      
      <div class="stat-item" style="border-left-color: #9b59b6">
        <h3>Âge Moyen</h3>
        <p>{{ store.avgAge() | number:'1.1-1' }} ans</p>
      </div>
      
      <div class="stat-item" style="border-left-color: #e67e22">
        <h3>Hommes / Femmes</h3>
        <p>{{ store.nbHommes() }} / {{ store.nbFemmes() }}</p>
      </div>
      
      <div class="stat-item" style="border-left-color: #1abc9c">
        <h3>Célibataires</h3>
        <p>{{ store.nbCelibataires() }}</p>
      </div>

      <div class="stat-item" style="border-left-color: #f1c40f">
        <h3>Travailleurs</h3>
        <p>{{ store.nbTravailleurs() }}</p>
      </div>
    </div>
  `
})
export class StatsComponent {
  readonly store = inject(ClientStore);
}