import { Component, AfterViewInit, Input } from '@angular/core';
import * as L from 'leaflet';
import { JeuxModel } from '../../models/jeux.model';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css']
})
export class MapComponent implements AfterViewInit {
  @Input() jeux: Array<JeuxModel> = [];

  private map!: L.Map;

  private initMap(): void {
    this.map = L.map('map', {
      center: [ Number(this.jeux[0].coordonnees.latitude), Number(this.jeux[0].coordonnees.longitude) ],
      zoom: 3
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);

    for (const jeu of this.jeux) {
      L.marker([Number(jeu.coordonnees.latitude), Number(jeu.coordonnees.longitude)], {
        icon: L.icon({
          iconSize: [ 25, 41 ],
          iconAnchor: [ 12, 41 ],
          iconUrl: 'leaflet/marker-icon.png',
          shadowUrl: 'leaflet/marker-shadow.png',
          shadowSize: [ 41, 41 ],
          shadowAnchor: [ 12, 41 ]
        }),
        riseOnHover: true
      })
        .addTo(this.map)
        .bindPopup(jeu.nom + ": " + jeu.description);
    }
  }

  constructor() { }

  ngAfterViewInit(): void {
    this.initMap();
  }
}