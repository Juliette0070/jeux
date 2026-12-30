import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { JeuxService } from '../../services/jeux';

@Component({
  selector: 'app-jeu-suppression',
  imports: [],
  templateUrl: './jeu-suppression.html',
  styleUrl: './jeu-suppression.css',
})
export class JeuSuppression implements OnInit {
  private jeuxService = inject(JeuxService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!window.confirm('Voulez-vous vraiment supprimer ce jeu ?')) {
      void this.router.navigate(['/jeux']);
      return;
    }

    this.jeuxService.delete(id).subscribe({
      next: () => {
        void this.router.navigate(['/jeux']);
      },
      error: (err) => {
        console.error(`Error deleting jeu with id ${id}:`, err);
        void this.router.navigate(['/jeux']);
      }
    });
  }
}
