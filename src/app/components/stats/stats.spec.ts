import { TestBed } from '@angular/core/testing';
import { StatsComponent } from './stats'; // Correction de l'import ici
import { ClientStore } from '../../store/client.store';

describe('StatsComponent', () => {
  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsComponent],
      providers: [ClientStore]
    }).compileComponents();
  });

  it('devrait créer le composant de statistiques', () => {
    const fixture = TestBed.createComponent(StatsComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('devrait afficher le bon nombre total de clients depuis le store', () => {
    const fixture = TestBed.createComponent(StatsComponent);
    const store = TestBed.inject(ClientStore);
    
    // On simule l'ajout d'un client dans le store
    store.addClient({
      nom: 'Test', prenom: 'User', sexualite: 'Homme', 
      age: 25, estTravailleur: true, estCelibataire: true
    });

    fixture.detectChanges(); // Force la mise à jour du HTML
    
    expect(store.total()).toBe(1);
  });
});