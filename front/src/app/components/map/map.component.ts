import { Component, AfterViewInit, Input } from '@angular/core';
import * as L from 'leaflet';
import { JeuxModel } from '../../models/jeux.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css'],
  host: {
    '[class.map-full]': 'size === "full"',
    '[class.map-compact]': 'size === "compact"'
  }
})
export class MapComponent implements AfterViewInit {
  @Input() jeux: Array<JeuxModel> = [];
  @Input() zoom = 10;
  @Input() size: 'full' | 'compact' = 'compact';

  private map!: L.Map;

  constructor(private router: Router) { }

  private initMap(): void {
    if (this.jeux.length === 0) {
      return;
    }

    this.map = L.map('map', {
      center: [ Number(this.jeux[0].coordonnees.latitude), Number(this.jeux[0].coordonnees.longitude) ],
      zoom: this.zoom
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      minZoom: 3,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);

    for (const jeu of this.jeux) {
      const marker = L.marker([Number(jeu.coordonnees.latitude), Number(jeu.coordonnees.longitude)], {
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
        .bindTooltip(jeu.nom, {
          direction: 'top',
          offset: [0, -41]
        });

      marker.on('click', () => {
        void this.router.navigate(['/jeux', jeu.id]);
      });
    }
  }

  ngAfterViewInit(): void {
    this.initMap();
  }
}