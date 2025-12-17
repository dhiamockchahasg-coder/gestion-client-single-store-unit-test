// AJOUTER 'inject' DANS LES IMPORTS CI-DESSOUS
import { Component, inject } from '@angular/core'; 
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { ClientStore } from '../../store/client.store';

@Component({
  selector: 'app-insert-client',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Ajouter un Client</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
       <input formControlName="nom" placeholder="Nom">
       <input formControlName="prenom" placeholder="Prénom">
       <select formControlName="sexualite">
         <option value="Homme">Homme</option>
         <option value="Femme">Femme</option>
       </select>
       <input type="number" formControlName="age" placeholder="Âge">
       <label><input type="checkbox" formControlName="estTravailleur"> Travailleur</label>
       <label><input type="checkbox" formControlName="estCelibataire"> Célibataire</label>
       <button type="submit" [disabled]="form.invalid">Enregistrer</button>
    </form>
  `
})
export class InsertClientComponent {
  // Maintenant 'inject' sera reconnu
  readonly store = inject(ClientStore);

  form = new FormGroup({
    nom: new FormControl('', Validators.required),
    prenom: new FormControl('', Validators.required),
    sexualite: new FormControl<'Homme' | 'Femme'>('Homme'),
    age: new FormControl(0, [Validators.required, Validators.min(0)]),
    estTravailleur: new FormControl(false),
    estCelibataire: new FormControl(false),
  });

  onSubmit() {
    if (this.form.valid) {
      this.store.addClient(this.form.getRawValue() as any);
      this.form.reset({ sexualite: 'Homme', age: 0, estTravailleur: false, estCelibataire: false });
      alert('Client ajouté !');
    }
  }
}