import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { UtilisateurService } from '../../services/utilisateur';
import { ActivatedRoute } from '@angular/router';
import { UtilisateurSuppression } from '../utilisateur-suppression/utilisateur-suppression';

@Component({
  selector: 'app-utilisateur-component',
  imports: [UtilisateurSuppression],
  templateUrl: './utilisateur-component.html',
  styleUrl: './utilisateur-component.css',
  providers: [UtilisateurService]
})
export class UtilisateurComponent {
  private utilisateurService = inject(UtilisateurService);
  private route = inject(ActivatedRoute);

  utilisateur = toSignal(
    this.route.params.pipe(
      switchMap(params => this.utilisateurService.getById(Number(params['id'])))
    ),
    { initialValue: null }
  );
}
