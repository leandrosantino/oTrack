import { AuthService } from '@/app/services/auth';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, ViewChild } from '@angular/core';
import * as L from 'leaflet';
import { map as lmap, Map, tileLayer } from 'leaflet';

L.Icon.Default.imagePath = 'assets/leaflet/';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styles: [`.map-container { height: 100vh; width: 100vw; }`]
})
export class Home implements AfterViewInit {
  @ViewChild('mapContainer', { static: true }) mapRef!: ElementRef<HTMLDivElement>;
  private map!: Map;

  private readonly authService = inject(AuthService)

  ngAfterViewInit() {
    this.map = lmap(this.mapRef.nativeElement)
      .setView([-8.062005123562548, -34.91625188778506], 30);

    this.map.whenReady(() => {
      setTimeout(() => this.map.invalidateSize(), 0);
    });

    tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(this.map);

    this.addMarkers()
  }



  private addMarkers(): void {
    const locations = [
      { lat: -8.062005123562548, lng: -34.91625188778506, label: 'Local A' },
    ];

    locations.forEach(loc => {
      L.marker([loc.lat, loc.lng])
        .addTo(this.map)
        .on('click', () => {
          this.map.setView([loc.lat, loc.lng], 30)
        })
        .bindPopup(loc.label);
    });
  }

}
