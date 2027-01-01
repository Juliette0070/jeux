import { Component, inject } from '@angular/core';
import { ReservationService } from '../../services/reservation';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-reservation-list-component',
  imports: [MatTableModule],
  templateUrl: './reservation-list-component.html',
  styleUrl: './reservation-list-component.css',
})
export class ReservationListComponent {
  private reservationService = inject(ReservationService);
  reservations = this.reservationService.getAll();
  columnsToDisplay = ["details", "utilisateur_id", "jeux_id", "reservation", "date_debut", "date_fin", "modifier", "supprimer"];
}
