import { Injectable } from '@angular/core';
import { Coordinates, MapMarker } from '../website/yandex-map/map-marker.model';

declare const ymaps: any; // Можно поставить @types/yandex-maps для типизации

@Injectable({ providedIn: 'root' })
export class MapService {
  mapInstance: any;

  getDefaultCoordinates(): Coordinates {
    return { lat: 55.751244, lng: 37.618423, zoom: 10 };
  }

  initMap(containerId: string, coords: Coordinates): Promise<any> {
    return new Promise((resolve) => {
      ymaps.ready(() => {
        this.mapInstance = new ymaps.Map(containerId, {
          center: [coords.lat, coords.lng],
          zoom: coords.zoom ?? 10,
          controls: ['zoomControl', 'geolocationControl']
        });
        resolve(this.mapInstance);
      });
    });
  }

  addMarker(marker: MapMarker) {
    if (!this.mapInstance) return;

    const balloonContent = `
    <div style="font-family: Inter, sans-serif; max-width: 250px;">
      ${marker.address ? `<b>Адрес:</b><br>${marker.address}<br><br>` : ''}
      ${marker.phone ? `<b>Телефон:</b> <a href="tel:${marker.phone.replace(/\D/g, '')}">${marker.phone}</a><br><br>` : ''}
      ${marker.email ? `<b>Почта:</b> <a href="mailto:${marker.email}">${marker.email}</a><br><br>` : ''}
      ${marker.workTime ? `<b>График работы:</b><br>${marker.workTime}` : ''}
    </div>
  `;

    const placemark = new ymaps.Placemark(
      [marker.coordinates.lat, marker.coordinates.lng],
      {
        balloonContent,
         hintContent: marker.title ?? ''
      }
    );

    // 👇 При клике зумим и центруем карту
    placemark.events.add('click', () => {
      this.focusOnMarker(marker.coordinates);
    });

    this.mapInstance.geoObjects.add(placemark);
  }

  /** Центрируем карту на координаты с увеличением */
  focusOnMarker(coords: Coordinates, zoomLevel = 15) {
    if (!this.mapInstance) return;
    this.mapInstance.setCenter([coords.lat, coords.lng], zoomLevel, {
      duration: 300, // плавная анимация
    });
  }

  /** Получение координат пользователя */
  getUserLocation(): Promise<Coordinates | null> {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(null);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          resolve({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
            zoom: 14,
          });
        },
        () => resolve(null)
      );
    });
  }
}
