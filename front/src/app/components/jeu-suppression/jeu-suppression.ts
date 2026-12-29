import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { JeuxService } from '../../services/jeux';

@Component({
  selector: 'app-jeu-suppression',
  imports: [],
  templateUrl: './jeu-suppression.html',
  styleUrl: './jeu-suppression.css',
})
export class JeuSuppression {
  private jeuxService = inject(JeuxService);
  private router = inject(Router);
  // id donnée par le parent
  @Input() id!: number;

  deleteJeu(id: number) {
    if (!window.confirm('Voulez-vous vraiment supprimer ce jeu ?')) {
      return;
    }

    this.jeuxService.delete(id).subscribe({
      next: () => {
        void this.router.navigate(['/jeux']);
      },
      error: (err) => {
        console.error(`Error deleting jeu with id ${id}:`, err);
      }
    });
  }
}
