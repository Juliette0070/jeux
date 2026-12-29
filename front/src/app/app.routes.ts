import { Routes } from '@angular/router';
import {UtilisateurComponent} from './components/utilisateur-component/utilisateur-component';
import {HomeComponent} from './components/home-component/home-component';
import {JeuComponent} from './components/jeu-component/jeu-component';
import { UtilisateurListComponent } from './components/utilisateur-list-component/utilisateur-list-component';
import { UtilisateurForm } from './components/utilisateur-form/utilisateur-form';
import { JeuForm } from './components/jeu-form/jeu-form';
import { JeuListComponent } from './components/jeu-list-component/jeu-list-component';
import { ConnexionComponent } from './components/connexion-component/connexion-component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'connexion', component: ConnexionComponent },
  { path: 'utilisateurs', component: UtilisateurListComponent },
  { path: 'utilisateurs/creer', component: UtilisateurForm },
  { path: 'utilisateurs/:id/modifier', component: UtilisateurForm },
  { path: 'utilisateurs/:id/supprimer', component: UtilisateurForm },
  { path: 'utilisateurs/:id', component: UtilisateurComponent },
  { path: 'jeux', component: JeuListComponent },
  { path: 'jeux/creer', component: JeuForm },
  { path: 'jeux/:id/modifier', component: JeuForm },
  { path: 'jeux/:id/supprimer', component: JeuComponent },
  { path: 'jeux/:id', component: JeuComponent }
];
