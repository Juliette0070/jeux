import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JeuxService } from '../../services/jeux';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap, tap } from 'rxjs';
import { CoordonneesModel } from '../../models/coordonnees.model';

@Component({
  selector: 'app-jeu-form',
  imports: [ReactiveFormsModule],
  templateUrl: './jeu-form.html',
  styleUrl: './jeu-form.css',
})
export class JeuForm {
  private jeuxService = inject(JeuxService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form = new FormGroup({
    nom: new FormControl('', { nonNullable: true, validators: Validators.required }),
    quantite: new FormControl(0, { nonNullable: true, validators: Validators.required }),
    description: new FormControl('', { nonNullable: true, validators: Validators.required }),
    coordonnees: new FormGroup({
      latitude: new FormControl('', { nonNullable: true, validators: Validators.required }),
      longitude: new FormControl('', { nonNullable: true, validators: Validators.required }),
    })
  })

  isSaving = signal(false);
  saveError = signal<string | null>(null);
  
  isEditMode = toSignal(
    this.route.params.pipe(map(params => params['id'] !== undefined)),
    { initialValue: false }
  );

  jeu = toSignal(
    this.route.params.pipe(
      switchMap(params => {
        const id = params['id'];

        if (id === undefined) {
          return of(null);
        }

        return this.jeuxService.getById(Number(id)).pipe(
          tap(jeu => this.form.patchValue(jeu)),
          catchError(() => {
            this.saveError.set("Impossible de charger le jeu.");
            return of(null);
          })
        )
      })
    ),
    { initialValue: null }
  );

  onSubmit(): void {
    const existingJeu = this.jeu();

    if (
      this.form.invalid ||
      this.isSaving() ||
      (this.isEditMode() && !existingJeu)
    ) {
      return;
    }

    this.isSaving.set(true);
    this.saveError.set(null);

    const formValue = this.form.getRawValue();
    if (formValue.coordonnees === null) {
      return;
    }

    const jeuValueForm = {
      ...formValue,
      coordonnees: {
        id: existingJeu?.coordonnees.id ?? 0,
        jeux_id: existingJeu?.coordonnees.jeux_id ?? 0,
        ...formValue.coordonnees,
      },
    };
    const saveRequest = existingJeu
      ? this.jeuxService.update(existingJeu.id, {
        id: existingJeu.id,
        ...jeuValueForm,
        coordonnees: {
          ...existingJeu.coordonnees,
          ...jeuValueForm.coordonnees,
        },
      })
      : this.jeuxService.create(jeuValueForm);

    console.log(saveRequest);
    saveRequest.subscribe({
      next: savedJeu => {
        console.log(savedJeu);
        this.isSaving.set(false);
        void this.router.navigate(['/jeux', savedJeu.id]);
      },
      error: () => {
        this.saveError.set("Impossible d'enregistrer le jeu.");
        this.isSaving.set(false);
      },
    });
  }
}
