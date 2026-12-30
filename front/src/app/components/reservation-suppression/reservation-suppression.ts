import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../services/reservation';

@Component({
  selector: 'app-reservation-suppression',
  imports: [],
  templateUrl: './reservation-suppression.html',
  styleUrl: './reservation-suppression.css',
})
export class ReservationSuppression implements OnInit {
  private reservationService = inject(ReservationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!window.confirm('Voulez-vous vraiment supprimer cette réservation ?')) {
      void this.router.navigate(['/reservations']);
      return;
    }

    this.reservationService.delete(id).subscribe({
      next: () => {
        void this.router.navigate(['/reservations']);
      },
      error: (err) => {
        console.error(`Error deleting reservation with id ${id}:`, err);
        void this.router.navigate(['/reservations']);
      },
    });
  }
}
