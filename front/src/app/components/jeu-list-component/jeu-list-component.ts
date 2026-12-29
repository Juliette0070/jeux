import { Component, inject } from '@angular/core';
import { JeuxService } from '../../services/jeux';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-jeu-list-component',
  imports: [AsyncPipe],
  templateUrl: './jeu-list-component.html',
  styleUrl: './jeu-list-component.css',
})
export class JeuListComponent {
  private jeuxService = inject(JeuxService);
  jeux = this.jeuxService.getAll();
}
