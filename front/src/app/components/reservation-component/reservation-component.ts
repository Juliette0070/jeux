import { Component, computed, inject } from '@angular/core';
import { ReservationService } from '../../services/reservation';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, switchMap } from 'rxjs';
import { JeuxService } from '../../services/jeux';
import { MapComponent } from '../map/map.component';
import { UtilisateurService } from '../../services/utilisateur';

@Component({
  selector: 'app-reservation-component',
  imports: [MapComponent],
  templateUrl: './reservation-component.html',
  styleUrl: './reservation-component.css',
})
export class ReservationComponent {
  private reservationService = inject(ReservationService);
  private jeuxService = inject(JeuxService);
  private utilisateurService = inject(UtilisateurService);
  private route = inject(ActivatedRoute);

  private reservationDetails = toSignal(
    this.route.params.pipe(
      switchMap(params => this.reservationService.getById(Number(params['id'])).pipe(
        switchMap(reservation => this.jeuxService.getById(reservation.jeux_id).pipe(
          switchMap(jeu => this.utilisateurService.getById(reservation.utilisateur_id).pipe(
            map(utilisateur => ({ reservation, jeu, utilisateur }))
          ))
        ))
      ))
    ),
    { initialValue: null }
  );

  reservation = computed(() => this.reservationDetails()?.reservation ?? null);
  jeu = computed(() => this.reservationDetails()?.jeu ?? null);
  utilisateur = computed(() => this.reservationDetails()?.utilisateur ?? null);

  formatDate(value: unknown): string {
    if (typeof value !== 'string') {
      return '';
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return date.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}
