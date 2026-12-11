import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UtilisateurService } from '../../services/utilisateur';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap, tap } from 'rxjs';
import { Utilisateur } from '../../models/utilisateur.model';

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
  saveSuccess = signal(false);

  utilisateur = toSignal(
    this.route.params.pipe(
      switchMap(params =>
        this.utilisateurService
          .getById(Number(params['id']))
          .pipe(tap(utilisateur => this.form.patchValue(utilisateur)))
      )
    ),
    { initialValue: null }
  );

  onSubmit(): void {
    const utilisateur = this.utilisateur();

    if (!utilisateur || this.form.invalid || this.isSaving()) {
      return;
    }

    const updatedUtilisateur: Utilisateur = {
      id: utilisateur.id,
      ...this.form.getRawValue(),
    };

    this.isSaving.set(true);
    this.saveError.set(null);
    this.saveSuccess.set(false);

    this.utilisateurService.update(utilisateur.id, updatedUtilisateur).subscribe({
      next: savedUtilisateur => {
        this.form.patchValue(savedUtilisateur);
        this.form.markAsPristine();
        this.saveSuccess.set(true);
        this.isSaving.set(false);
        // rediriger vers la page de l'utilisateur après la sauvegarde réussie
        return this.router.navigate(['../'], { relativeTo: this.route });
      },
      error: () => {
        this.saveError.set("Impossible de modifier l'utilisateur.");
        this.isSaving.set(false);
      },
    });
  }
}
