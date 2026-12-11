import { Routes } from '@angular/router';
import {UtilisateurComponent} from './components/utilisateur-component/utilisateur-component';
import {HomeComponent} from './components/home-component/home-component';
import {JeuxComponent} from './components/jeux-component/jeux-component';
import { UtilisateurListComponent } from './components/utilisateur-list-component/utilisateur-list-component';
import { UtilisateurForm } from './components/utilisateur-form/utilisateur-form';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'utilisateurs', component: UtilisateurListComponent },
  { path: 'utilisateurs/creer', component: UtilisateurForm },
  { path: 'utilisateurs/:id/modifier', component: UtilisateurForm },
  { path: 'utilisateurs/:id/supprimer', component: UtilisateurForm },
  { path: 'utilisateurs/:id', component: UtilisateurComponent },
  { path: 'jeux', component: JeuxComponent },
  { path: 'jeux/creer', component: JeuxComponent },
  { path: 'jeux/:id/modifier', component: JeuxComponent },
  { path: 'jeux/:id/supprimer', component: JeuxComponent },
  { path: 'jeux/:id', component: JeuxComponent }
];
