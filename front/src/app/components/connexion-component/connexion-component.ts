import { Component } from '@angular/core';
import { Utilisateur } from '../../models/utilisateur.model';
import { Router } from '@angular/'

@Component({
  selector: 'app-connexion-component',
  imports: [],
  templateUrl: './connexion-component.html',
  styleUrl: './connexion-component.css',
})
export class ConnexionComponent {
  username = '';
  motDePasse = '';
  messageErreur = '';

  constructor(private router: Router) {}

  onSubmit():void {
    if (!this.username.trim() || !this.motDePasse.trim()) {
      this.messageErreur = "Merci de saisir votre nom d'utilisateur et votre mot de passe";
      return;
    }
    this.messageErreur = '';
    this.router.navigate(['/']);
  }
}
