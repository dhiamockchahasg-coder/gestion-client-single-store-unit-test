import { signalStore, withState, withComputed, withMethods, patchState } from '@ngrx/signals';
import { computed } from '@angular/core';

export interface Client {
  id: string;
  nom: string;
  prenom: string;
  sexualite: 'Homme' | 'Femme';
  age: number;
  estTravailleur: boolean;
  estCelibataire: boolean;
}

interface ClientState {
  clients: Client[];
}

const initialState: ClientState = {
  clients: [],
};

export const ClientStore = signalStore(
  { providedIn: 'root' },
  withState(initialState),
  // Calcul automatique des statistiques (Réactif)
  withComputed(({ clients }) => ({
    total: computed(() => clients().length),
    avgAge: computed(() => clients().length ? clients().reduce((acc, c) => acc + c.age, 0) / clients().length : 0),
    nbHommes: computed(() => clients().filter(c => c.sexualite === 'Homme').length),
    nbFemmes: computed(() => clients().filter(c => c.sexualite === 'Femme').length),
    nbCelibataires: computed(() => clients().filter(c => c.estCelibataire).length),
    nbTravailleurs: computed(() => clients().filter(c => c.estTravailleur).length),
  })),
  // Méthode pour modifier l'état
  withMethods((store) => ({
    addClient(client: Omit<Client, 'id'>) {
      const newClient = { ...client, id: crypto.randomUUID() };
      patchState(store, (state) => ({ clients: [...state.clients, newClient] }));
    },
  }))
);