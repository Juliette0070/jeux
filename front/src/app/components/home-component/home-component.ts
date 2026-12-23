import { Component, inject } from '@angular/core';
import {MapComponent} from '../map/map.component';
import { JeuxService } from '../../services/jeux';
import { JeuxModel } from '../../models/jeux.model';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-home-component',
  imports: [MapComponent, AsyncPipe],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {
  private jeuxService = inject(JeuxService);
  jeux$ = this.jeuxService.getAll();
}
