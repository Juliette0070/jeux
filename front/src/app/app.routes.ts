import { Routes } from '@angular/router';
import {UtilisateurComponent} from './utilisateur-component/utilisateur-component';

export const routes: Routes = [
  { path: '/', component: UtilisateurComponent },
  { path: '/utilisateurs', component: UtilisateurComponent },
  { path: '/utilisateurs/creer', component: UtilisateurComponent },
  { path: '/utilisateurs/:id/modifier', component: UtilisateurComponent },
  { path: '/utilisateurs/:id/supprimer', component: UtilisateurComponent },
  { path: '/utilisateurs/:id', component: UtilisateurComponent },
  { path: '/jeux', component: UtilisateurComponent },
  { path: '/jeux/creer', component: UtilisateurComponent },
  { path: '/jeux/:id/modifier', component: UtilisateurComponent },
  { path: '/jeux/:id/supprimer', component: UtilisateurComponent },
  { path: '/jeux/:id', component: UtilisateurComponent }
];
