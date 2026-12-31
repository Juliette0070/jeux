import { Component, inject, signal } from '@angular/core';
import { ReservationService } from '../../services/reservation';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { DatePipe } from '@angular/common';
import { UtilisateurService } from '../../services/utilisateur';
import { JeuxService } from '../../services/jeux';
import { ReservationModel } from '../../models/reservation.model';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm {
  private reservationService = inject(ReservationService);
  private utilisateurService = inject(UtilisateurService);
  private jeuxService = inject(JeuxService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  utilisateurs = toSignal(this.utilisateurService.getAll(), { initialValue: [] });
  jeux = toSignal(this.jeuxService.getAll(), { initialValue: [] });
  reservations = toSignal(this.reservationService.getAll(), { initialValue: [] });

  form = new FormGroup({
    utilisateur_id: new FormControl(0, { nonNullable: true, validators: Validators.required }),
    jeux_id: new FormControl(0, { nonNullable: true, validators: Validators.required }),
    reservation: new FormControl({ value: 0, disabled: true }, { nonNullable: true, validators: [Validators.required, Validators.min(1)] }),
    date_debut: new FormControl('', { nonNullable: true, validators: Validators.required }),
    date_fin: new FormControl('', { nonNullable: true, validators: Validators.required })
  });

  isSaving = signal(false);
  saveError = signal<string | null>(null);

  constructor() {
    this.form.controls.jeux_id.valueChanges.subscribe(() => this.updateQuantityState());
    this.form.controls.date_debut.valueChanges.subscribe(() => this.updateQuantityState());
    this.form.controls.date_fin.valueChanges.subscribe(() => this.updateQuantityState());
  }

  isEditMode = toSignal(
    this.route.params.pipe(map(params => params['id'] !== undefined)),
    { initialValue: false }
  );

  reservation = toSignal(
    this.route.params.pipe(
      switchMap(params => {
        const id = params['id'];

        if (id === undefined) {
          return of(null);
        }

        return this.reservationService.getById(Number(id)).pipe(
          tap(reservation => this.form.patchValue({
            utilisateur_id: reservation.utilisateur_id,
            jeux_id: reservation.jeux_id,
            reservation: reservation.reservation,
            date_debut: this.toDatetimeLocal(reservation.date_debut),
            date_fin: this.toDatetimeLocal(reservation.date_fin),
          }, { emitEvent: true })),
          catchError(() => {
            this.saveError.set("Impossible de charger la réservation.");
            return of(null);
          })
        )
      })
    ),
    { initialValue: null }
  );

  private toDatetimeLocal(value: DatePipe): string {
    const dateValue = value as unknown as string;
    if (typeof dateValue !== 'string') {
      return '';
    }
    return dateValue.length >= 16 ? dateValue.slice(0, 16) : dateValue;
  }

  todayLocal(): string {
    const now = new Date();
    const pad = (value: number) => value.toString().padStart(2, '0');
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}`;
  }

  availableQuantity(): number {
    const jeuId = Number(this.form.controls.jeux_id.value);
    const debut = this.toDate(this.form.controls.date_debut.value);
    const fin = this.toDate(this.form.controls.date_fin.value);
    const jeu = this.jeux().find(item => item.id === jeuId);

    if (!jeu || !debut || !fin || fin <= debut) {
      return jeu?.quantite ?? 0;
    }

    const existing = this.reservations().filter(reservation => {
      const start = this.toDate(reservation.date_debut);
      const end = this.toDate(reservation.date_fin);
      return reservation.jeux_id === jeuId &&
        (!this.isEditMode() || reservation.id !== this.reservation()?.id) &&
        start !== null && end !== null && start < fin && end > debut;
    });

    const boundaries: Date[] = [debut, fin];
    for (const reservation of existing) {
      const reservationStart = this.toDate(reservation.date_debut);
      const reservationEnd = this.toDate(reservation.date_fin);
      if (reservationStart && reservationEnd) {
        boundaries.push(reservationStart > debut ? reservationStart : debut);
        boundaries.push(reservationEnd < fin ? reservationEnd : fin);
      }
    }

    const sorted = [...new Set(boundaries.map(date => date.getTime()))]
      .sort((a, b) => a - b)
      .map(time => new Date(time));

    let maxUsed = 0;
    for (let i = 0; i < sorted.length - 1; i++) {
      const segmentStart = sorted[i];
      const segmentEnd = sorted[i + 1];
      const used = existing.reduce((total, reservation) => {
        const start = this.toDate(reservation.date_debut);
        const end = this.toDate(reservation.date_fin);
        return start && end && start <= segmentStart && end >= segmentEnd
          ? total + reservation.reservation
          : total;
      }, 0);
      maxUsed = Math.max(maxUsed, used);
    }

    return Math.max(0, jeu.quantite - maxUsed);
  }

  periodIsComplete(): boolean {
    const jeuId = Number(this.form.controls.jeux_id.value);
    const debut = this.toDate(this.form.controls.date_debut.value);
    const fin = this.toDate(this.form.controls.date_fin.value);
    return jeuId > 0 && debut !== null && fin !== null && fin > debut;
  }

  private updateQuantityState(): void {
    if (this.periodIsComplete()) {
      this.form.controls.reservation.enable();
    } else {
      this.form.controls.reservation.disable();
    }
  }

  clampQuantity(): void {
    if (!this.periodIsComplete()) {
      return;
    }

    const maximum = this.availableQuantity();
    const quantity = Number(this.form.controls.reservation.value);
    if (quantity > maximum) {
      this.form.controls.reservation.setValue(maximum);
    } else if (quantity < 0) {
      this.form.controls.reservation.setValue(1);
    }
  }

  private toDate(value: DatePipe | string): Date | null {
    if (value == null) return null;
    const date = new Date(value as unknown as string);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  private validateReservation(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const values = control.value as {
        jeux_id: number;
        reservation: number;
        date_debut: string;
        date_fin: string;
      };
      const errors: ValidationErrors = {};
      const debut = this.toDate(values.date_debut);
      const fin = this.toDate(values.date_fin);
      const now = new Date();

      if (debut && debut < now) {
        errors['dateInPast'] = true;
      }
      if (debut && fin && fin <= debut) {
        errors['invalidDateRange'] = true;
      }
      if (values.reservation <= 0) {
        errors['invalidQuantity'] = true;
      } else if (this.availableQuantity() < values.reservation) {
        errors['quantityUnavailable'] = true;
      }

      return Object.keys(errors).length ? errors : null;
    };
  }

  onSubmit(): void {
    const debut = this.toDate(this.form.controls.date_debut.value);
    const fin = this.toDate(this.form.controls.date_fin.value);
    const quantity = Number(this.form.controls.reservation.value);
    const now = new Date();

    if (debut && debut < now) {
      this.saveError.set("La réservation ne peut pas commencer avant maintenant.");
      return;
    }
    if (debut && fin && fin <= debut) {
      this.saveError.set("La date de fin doit être après la date de début.");
      return;
    }
    if (quantity <= 0) {
      this.saveError.set("La quantité réservée doit être supérieure à zéro.");
      return;
    }
    if (this.periodIsComplete() && this.availableQuantity() < quantity) {
      this.saveError.set(`Il reste ${this.availableQuantity()} exemplaire(s) disponible(s) sur cette période.`);
      return;
    }

    const existingReservation = this.reservation();

    if (
      this.form.invalid ||
      this.isSaving() ||
      (this.isEditMode() && !existingReservation)
    ) {
      return;
    }

    this.isSaving.set(true);
    this.saveError.set(null);

    const formValue = this.form.getRawValue();
    const reservationValue: Omit<ReservationModel, 'id'> = {
      utilisateur_id: Number(formValue.utilisateur_id),
      jeux_id: Number(formValue.jeux_id),
      reservation: Number(formValue.reservation),
      date_debut: formValue.date_debut as unknown as DatePipe,
      date_fin: formValue.date_fin as unknown as DatePipe,
    };
    const saveRequest = existingReservation
      ? this.reservationService.update(existingReservation.id, {
          id: existingReservation.id,
          ...reservationValue,
        })
      : this.reservationService.create(reservationValue);

    saveRequest.subscribe({
      next: savedReservation => {
        this.isSaving.set(false);
        void this.router.navigate(['/reservations', savedReservation.id]);
      },
      error: (error: HttpErrorResponse) => {
        this.saveError.set(
          typeof error.error === 'string'
            ? error.error
            : "Impossible d'enregistrer la réservation."
        );
        this.isSaving.set(false);
      },
    });
  }
}
