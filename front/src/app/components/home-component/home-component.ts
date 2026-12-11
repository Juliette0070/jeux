import { Component } from '@angular/core';
import {MapComponent} from '../map-component/map-component';

@Component({
  selector: 'app-home-component',
  imports: [MapComponent],
  templateUrl: './home-component.html',
  styleUrl: './home-component.css',
})
export class HomeComponent {}
