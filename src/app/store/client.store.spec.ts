import { TestBed } from '@angular/core/testing';
import { ClientStore } from './client.store';

describe('ClientStore', () => {
  
  // Test 1 : Vérifier l'état initial
  it('devrait avoir une liste de clients vide au démarrage', () => {
    const store = TestBed.inject(ClientStore);
    expect(store.clients()).toEqual([]);
    expect(store.total()).toBe(0);
  });

  // Test 2 : Vérifier l'ajout et les calculs de statistiques
  it('devrait calculer correctement la moyenne d age et les genres', () => {
    const store = TestBed.inject(ClientStore);

    // Ajout d'un homme de 20 ans
    store.addClient({
      nom: 'Test',
      prenom: 'Homme',
      sexualite: 'Homme',
      age: 20,
      estTravailleur: true,
      estCelibataire: true
    });

    // Ajout d'une femme de 40 ans
    store.addClient({
      nom: 'Test',
      prenom: 'Femme',
      sexualite: 'Femme',
      age: 40,
      estTravailleur: false,
      estCelibataire: false
    });

    // Vérifications (Assertions)
    expect(store.total()).toBe(2);
    expect(store.nbHommes()).toBe(1);
    expect(store.nbFemmes()).toBe(1);
    expect(store.avgAge()).toBe(30); // (20 + 40) / 2
    expect(store.nbCelibataires()).toBe(1);
  });
});