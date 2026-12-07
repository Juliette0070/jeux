import { Injectable, Component, inject } from '@angular/core';
import { UtilisateurService } from '../services/utilisateur';

@Component({
  selector: 'app-utilisateur-component',
  imports: [],
  templateUrl: './utilisateur-component.html',
  styleUrl: './utilisateur-component.css',
  providers: [UtilisateurService]
})
export class UtilisateurComponent {
  private utilisateurService = inject(UtilisateurService);
}

@Injectable({
  providedIn: 'root'
})
export class ApiService { }
