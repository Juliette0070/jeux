import { Component, inject, OnInit } from '@angular/core';
import { UtilisateurService } from '../../services/utilisateur';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-utilisateur-suppression',
  imports: [],
  templateUrl: './utilisateur-suppression.html',
  styleUrl: './utilisateur-suppression.css',
})
export class UtilisateurSuppression implements OnInit {
  private utilisateursService = inject(UtilisateurService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!window.confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      void this.router.navigate(['/utilisateurs']);
      return;
    }

    this.utilisateursService.delete(id).subscribe({
      next: () => {
        void this.router.navigate(['/utilisateurs']);
      },
      error: (err) => {
        console.error(`Error deleting utilisateur with id ${id}:`, err);
        void this.router.navigate(['/utilisateurs']);
      }
    });
  }
}
