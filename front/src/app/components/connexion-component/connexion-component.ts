import { Component, inject, signal } from '@angular/core';
import { UtilisateurModel } from '../../models/utilisateur.model';
import { Router } from '@angular/router'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-connexion-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './connexion-component.html',
  styleUrl: './connexion-component.css',
})
export class ConnexionComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  username = '';
  motDePasse = '';
  messageErreur = signal('');

  connecter(): void {
    this.messageErreur.set('');
    this.auth.login(this.username, this.motDePasse).subscribe({
      next: () => this.router.navigate(['/utilisateurs']),
      error: () => this.messageErreur.set('Identifiants incorrects'),
    });
  }
}
