import { Component, inject } from '@angular/core';
import { UtilisateurService } from '../../services/utilisateur';
import { AsyncPipe } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-utilisateur-list-component',
  imports: [AsyncPipe, MatTableModule],
  templateUrl: './utilisateur-list-component.html',
  styleUrl: './utilisateur-list-component.css',
})
export class UtilisateurListComponent {
  private utilisateurService = inject(UtilisateurService);
  utilisateurs = this.utilisateurService.getAll();

  columnsToDisplay = ["username", "nom", "prenom"];
  dataSource = this.utilisateurs;
}
