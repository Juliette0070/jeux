import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { switchMap } from 'rxjs';
import { JeuxService } from '../../services/jeux';
import { JeuSuppression } from '../jeu-suppression/jeu-suppression';

@Component({
  selector: 'app-jeu-component',
  imports: [JeuSuppression],
  templateUrl: './jeu-component.html',
  styleUrl: './jeu-component.css',
})
export class JeuComponent {
  private jeuxService = inject(JeuxService);
  private route = inject(ActivatedRoute);

  jeu = toSignal(
    this.route.params.pipe(
      switchMap(params => this.jeuxService.getById(Number(params['id'])))
    ),
    { initialValue: null }
  )
}
