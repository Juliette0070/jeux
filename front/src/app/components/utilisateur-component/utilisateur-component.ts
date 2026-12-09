import { Component, inject } from '@angular/core';
import { UtilisateurService } from '../../services/utilisateur';
import {ActivatedRoute} from '@angular/router';
import {Utilisateur} from '../../models/utilisateur.model';
import {Observable, Subscription} from 'rxjs';

@Component({
  selector: 'app-utilisateur-component',
  imports: [],
  templateUrl: './utilisateur-component.html',
  styleUrl: './utilisateur-component.css',
  providers: [UtilisateurService]
})
export class UtilisateurComponent {
  private utilisateurService = inject(UtilisateurService);

  private route = inject(ActivatedRoute);
  id = 0;

  utilisateur?: Utilisateur;

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = Number(params['id']);
      this.utilisateurService.getById(this.id).subscribe(value => {
        console.log(value);
        this.utilisateur = value;
      });
    });
  }
}
