import { Component, inject, Input } from '@angular/core';
import { UtilisateurService } from '../../services/utilisateur';
import { Router } from '@angular/router';

@Component({
  selector: 'app-utilisateur-suppression',
  imports: [],
  templateUrl: './utilisateur-suppression.html',
  styleUrl: './utilisateur-suppression.css',
})
export class UtilisateurSuppression {
  private utilisateursService = inject(UtilisateurService);
  private router = inject(Router);
  // id donnée par le parent
  @Input() id!: number;

  deleteUtilisateur(id: number) {
    if (!window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      return;
    }

    this.utilisateursService.delete(id).subscribe({
      next: () => {
        void this.router.navigate(['/utilisateurs']);
      },
      error: (err) => {
        console.error(`Error deleting utilisateur with id ${id}:`, err);
      }
    });
  }
}
