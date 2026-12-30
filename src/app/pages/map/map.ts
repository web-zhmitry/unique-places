import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  afterRenderEffect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import * as L from 'leaflet';
import { ErrorState } from '../../components/error-state/error-state';
import { Loader } from '../../components/loader/loader';
import { PlaceModal } from '../../components/place-modal/place-modal';
import { Place } from '../../models/place';
import { CATEGORIES, CATEGORY_LABELS, CategoryPipe } from '../../shareds/pipes/category-pipe';
import { FavoritesStore } from '../../shareds/stores/favorites';
import { PlacesStore } from '../../shareds/stores/places';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-map',
  imports: [ErrorState, Loader, PlaceModal, CategoryPipe],
  templateUrl: './map.html',
  styleUrl: './map.css',
})
export class Map implements OnInit, OnDestroy {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public store = inject(PlacesStore);
  public favoritesStore = inject(FavoritesStore);

  selectedPlace = signal<Place | null>(null);
  category = signal('all');
  categories = CATEGORIES;
  mapContainer = viewChild<ElementRef<HTMLDivElement>>('mapContainer');

  private map: L.Map | null = null;
  private markersLayer: L.LayerGroup | null = null;

  private pinIcon = L.divIcon({
    className: 'map-pin',
    html:
      '<img class="map-pin__default" src="/img/marker.svg" width="16" height="22" alt="" draggable="false">' +
      '<img class="map-pin__active" src="/img/marker-active.svg" width="32" height="32" alt="" draggable="false">',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -30],
  });

  constructor() {
    afterRenderEffect(() => {
      const container = this.mapContainer();
      const places = this.store.places();
      const loading = this.store.loading();
      const error = this.store.error();

      if (!container || error) {
        return;
      }

      if (!this.map) {
        this.initMap(container.nativeElement);
      } else {
        this.map.invalidateSize();
      }

      if (loading) {
        this.map?.closePopup();
        return;
      }

      this.syncMarkers(places);
    });
  }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const category = params.get('category') || 'all';
      this.category.set(category);
      this.store.loadPlaces(category);
    });
  }

  ngOnDestroy(): void {
    this.map?.remove();
    this.map = null;
    this.markersLayer = null;
  }

  setCategory(category: string): void {
    this.router.navigate(['/map'], { queryParams: { category } });
  }

  isCategoryActive(category: string): boolean {
    return this.category() === category;
  }

  openDetails(place: Place): void {
    this.selectedPlace.set(place);
  }

  closeDetails(): void {
    this.selectedPlace.set(null);
  }

  onToggleFavorite(placeId: string): void {
    this.favoritesStore.toggleFavorite(placeId);
  }

  reload(): void {
    this.store.loadPlaces(this.category());
  }

  private initMap(element: HTMLElement): void {
    const map = L.map(element, {
      zoomControl: false,
      attributionControl: false,
      minZoom: 2,
      maxZoom: 19,
    }).setView([20, 0], 2);

    L.tileLayer('https://maps.wikimedia.org/osm-intl/{z}/{x}/{y}.png?lang=ru', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, ' +
        '<a href="https://maps.wikimedia.org/">Wikimedia</a>',
      maxZoom: 19,
    }).addTo(map);

    this.markersLayer = L.layerGroup().addTo(map);
    this.map = map;
  }

  private syncMarkers(places: Place[]): void {
    if (!this.markersLayer) {
      return;
    }
    this.markersLayer.clearLayers();

    for (const place of places) {
      if (place.latitude === null || place.longitude === null) {
        continue;
      }

      const marker = L.marker([place.latitude, place.longitude], {
        icon: this.pinIcon,
        title: place.name,
        alt: place.name,
      });

      marker.bindPopup(this.createPopupContent(place), {
        closeButton: false,
        minWidth: 0,
        maxWidth: 500,
      });
      marker.on('popupopen', () => marker.getElement()?.classList.add('map-pin--active'));
      marker.on('popupclose', () => marker.getElement()?.classList.remove('map-pin--active'));
      marker.addTo(this.markersLayer);
    }
  }

  private createPopupContent(place: Place): HTMLElement {
    const popup = document.createElement('div');
    popup.className = 'map-popup';

    const image = document.createElement('img');
    image.className = 'map-popup__image';
    image.src = `${environment.imagesBaseUrl}${place.imageUrl}`;
    image.alt = place.name;
    image.draggable = false;

    const info = document.createElement('div');
    info.className = 'map-popup__info';

    const title = document.createElement('div');
    title.className = 'map-popup__title';
    title.textContent = place.name;

    const category = document.createElement('div');
    category.className = 'map-popup__category';
    category.textContent = CATEGORY_LABELS[place.category] || place.category;

    const location = document.createElement('div');
    location.className = 'map-popup__location';
    location.textContent = `${place.city}, ${place.country}`;

    info.append(title, category, location);

    if (place.rating !== null && place.rating !== undefined) {
      const rating = document.createElement('div');
      rating.className = 'map-popup__rating';
      rating.textContent = place.rating.toFixed(1);
      info.append(rating);
    }

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'map-popup__button';
    button.textContent = 'Подробнее';
    button.addEventListener('click', () => this.openDetails(place));
    info.append(button);

    popup.append(image, info);
    return popup;
  }
}
