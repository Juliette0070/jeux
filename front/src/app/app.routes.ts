import { Routes } from '@angular/router';
import {UtilisateurComponent} from './components/utilisateur-component/utilisateur-component';
import {HomeComponent} from './components/home-component/home-component';
import {JeuxComponent} from './components/jeux-component/jeux-component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'utilisateurs', component: UtilisateurComponent },
  { path: 'utilisateurs/creer', component: UtilisateurComponent },
  { path: 'utilisateurs/:id/modifier', component: UtilisateurComponent },
  { path: 'utilisateurs/:id/supprimer', component: UtilisateurComponent },
  { path: 'utilisateurs/:id', component: UtilisateurComponent },
  { path: 'jeux', component: JeuxComponent },
  { path: 'jeux/creer', component: JeuxComponent },
  { path: 'jeux/:id/modifier', component: JeuxComponent },
  { path: 'jeux/:id/supprimer', component: JeuxComponent },
  { path: 'jeux/:id', component: JeuxComponent }
];
