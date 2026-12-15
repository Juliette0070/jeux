import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UtilisateurService } from '../../services/utilisateur';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, map, of, switchMap, tap } from 'rxjs';

@Component({
  selector: 'app-utilisateur-form',
  imports: [ReactiveFormsModule],
  templateUrl: './utilisateur-form.html',
  styleUrl: './utilisateur-form.css',
})
export class UtilisateurForm {
  private utilisateurService = inject(UtilisateurService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form = new FormGroup({
    prenom: new FormControl('', { nonNullable: true, validators: Validators.required }),
    nom: new FormControl('', { nonNullable: true, validators: Validators.required }),
    mail: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
    }),
    password: new FormControl('', { nonNullable: true, validators: Validators.required }),
    username: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });

  isSaving = signal(false);
  saveError = signal<string | null>(null);

  isEditMode = toSignal(
    this.route.params.pipe(map(params => params['id'] !== undefined)),
    { initialValue: false }
  );

  utilisateur = toSignal(
    this.route.params.pipe(
      switchMap(params => {
        const id = params['id'];

        if (id === undefined) {
          return of(null);
        }

        return this.utilisateurService.getById(Number(id)).pipe(
          tap(utilisateur => this.form.patchValue(utilisateur)),
          catchError(() => {
            this.saveError.set("Impossible de charger l'utilisateur.");
            return of(null);
          })
        );
      })
    ),
    { initialValue: null }
  );

  onSubmit(): void {
    const existingUtilisateur = this.utilisateur();

    if (
      this.form.invalid ||
      this.isSaving() ||
      (this.isEditMode() && !existingUtilisateur)
    ) {
      return;
    }

    this.isSaving.set(true);
    this.saveError.set(null);

    const formValue = this.form.getRawValue();
    const saveRequest = existingUtilisateur
      ? this.utilisateurService.update(existingUtilisateur.id, {
          id: existingUtilisateur.id,
          ...formValue,
        })
      : this.utilisateurService.create(formValue);

    console.log(saveRequest);
    saveRequest.subscribe({
      next: savedUtilisateur => {
        console.log(savedUtilisateur);
        this.isSaving.set(false);
        void this.router.navigate(['/utilisateurs', savedUtilisateur.id]);
      },
      error: () => {
        this.saveError.set("Impossible d'enregistrer l'utilisateur.");
        this.isSaving.set(false);
      },
    });
  }
}
