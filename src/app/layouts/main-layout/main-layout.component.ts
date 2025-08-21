import { Component } from '@angular/core';
import { Coordinates, MapMarker } from '../../website/yandex-map/map-marker.model';
import { AssortmentComponent } from '../../website/assortment/assortment.component';
import { FooterComponent } from '../../website/footer/footer.component';
import { HeaderComponent } from '../../website/header/header.component';
import { PopularProductComponent } from '../../website/popular-product/popular-product.component';
import { YandexMapComponent } from '../../website/yandex-map/yandex-map.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    HeaderComponent,
    FooterComponent,
    AssortmentComponent,
    PopularProductComponent,
    YandexMapComponent,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent {
  coordinates: Coordinates = { lat: 55.75, lng: 37.61, zoom: 10 };

  markers: MapMarker[] = [
  {
    coordinates: { lat: 55.726577, lng: 37.862255 },
    title: 'Главный склад',
    address: 'г. Москва, 14-й км МКАД, д. 50, Складской комплекс «Вектор»',
    phone: '+7 (495) 700-00-01',
    email: 'logistics@company.ru',
    workTime: 'ПН-СБ: 08:00–20:00, ВС: выходной',
  },
  {
    coordinates: { lat: 55.658981, lng: 37.865216 },
    title: 'Головной офис',
    address: 'г. Москва, ул. Промышленная, д. 12, БЦ «Панорама», офис 504',
    phone: '+7 (495) 700-00-02',
    email: 'office@company.ru',
    workTime: 'ПН-ПТ: 09:00–18:00, СБ-ВС: выходной',
  },
];
}
