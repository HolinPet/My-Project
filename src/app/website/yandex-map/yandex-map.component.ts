import { Component, Input, OnInit, AfterViewInit } from '@angular/core';
import { MapService } from '../../services/yandex-map.service';
import { Coordinates, MapMarker } from './map-marker.model';

@Component({
  selector: 'app-yandex-map',
  standalone: true,
  templateUrl: './yandex-map.component.html',
  styleUrls: ['./yandex-map.component.scss'],
})
export class YandexMapComponent implements OnInit, AfterViewInit {
  @Input() coords?: Coordinates;
  @Input() markers: MapMarker[] = [];
  @Input() enableUserLocation = false;

  mapId = 'yandex-map-' + Math.random().toString(36).substring(2, 9);

  constructor(private mapService: MapService) {}

  ngOnInit(): void {
    if (!this.coords) {
      this.coords = this.mapService.getDefaultCoordinates();
    }
  }

  async ngAfterViewInit() {
    // Если включено определение местоположения — пытаемся получить координаты
    if (this.enableUserLocation) {
      const userCoords = await this.mapService.getUserLocation();
      if (userCoords) {
        this.coords = userCoords;
        this.markers = [
          ...this.markers,
          { coordinates: userCoords, title: 'Вы здесь' },
        ];
      }
    }

    await this.mapService.initMap(this.mapId, this.coords!);
    this.markers.forEach((marker) => this.mapService.addMarker(marker));
  }
}
