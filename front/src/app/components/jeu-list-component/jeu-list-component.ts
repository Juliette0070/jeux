import { Component, inject } from '@angular/core';
import { JeuxService } from '../../services/jeux';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-jeu-list-component',
  imports: [MatTableModule],
  templateUrl: './jeu-list-component.html',
  styleUrl: './jeu-list-component.css',
})
export class JeuListComponent {
  private jeuxService = inject(JeuxService);
  jeux = this.jeuxService.getAll();
  columnsToDisplay = ["details", "nom", "description", "quantite", "latitude", "longitude", "modifier", "supprimer"];
}
