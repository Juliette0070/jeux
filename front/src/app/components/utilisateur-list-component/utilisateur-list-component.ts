import { Component, inject } from '@angular/core';
import { UtilisateurService } from '../../services/utilisateur';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-utilisateur-list-component',
  imports: [MatTableModule],
  templateUrl: './utilisateur-list-component.html',
  styleUrl: './utilisateur-list-component.css',
})
export class UtilisateurListComponent {
  private utilisateurService = inject(UtilisateurService);
  utilisateurs = this.utilisateurService.getAll();

  columnsToDisplay = ["details", "username", "nom", "prenom", "mail", "modifier", "supprimer"];
  dataSource = this.utilisateurs;
}
