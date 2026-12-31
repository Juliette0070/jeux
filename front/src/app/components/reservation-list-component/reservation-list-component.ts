import { Component, inject } from '@angular/core';
import { ReservationService } from '../../services/reservation';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-reservation-list-component',
  imports: [AsyncPipe],
  templateUrl: './reservation-list-component.html',
  styleUrl: './reservation-list-component.css',
})
export class ReservationListComponent {
  private reservationService = inject(ReservationService)
  reservations = this.reservationService.getAll()
}
