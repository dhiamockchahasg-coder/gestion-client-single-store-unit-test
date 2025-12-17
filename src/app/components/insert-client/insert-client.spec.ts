import { TestBed } from '@angular/core/testing';
import { InsertClientComponent } from './insert-client';
import { ClientStore } from '../../store/client.store';
import { vi } from 'vitest'; // Import important pour les mocks/spies

describe('InsertClientComponent', () => {
  
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InsertClientComponent],
      providers: [ClientStore]
    }).compileComponents();
  });

  it('devrait créer le composant', () => {
    const fixture = TestBed.createComponent(InsertClientComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('devrait invalider le formulaire si les champs obligatoires sont vides', () => {
    const fixture = TestBed.createComponent(InsertClientComponent);
    const component = fixture.componentInstance;
    
    component.form.controls.nom.setValue('');
    // Correction Vitest : toBe(false) ou toBeFalsy()
    expect(component.form.valid).toBe(false); 
  });

  it('devrait appeler la méthode addClient du store lors de la soumission', () => {
    const fixture = TestBed.createComponent(InsertClientComponent);
    const component = fixture.componentInstance;
    const store = TestBed.inject(ClientStore);
    
    // Correction Vitest : utiliser vi.spyOn
    const spy = vi.spyOn(store, 'addClient');

    component.form.setValue({
      nom: 'Durand',
      prenom: 'Anne',
      sexualite: 'Femme',
      age: 30,
      estTravailleur: true,
      estCelibataire: false
    });

    component.onSubmit();

    expect(spy).toHaveBeenCalled();
  });
});