import { Component, inject, OnInit, signal } from '@angular/core';
import { PlaceCard } from '../../components/place-card/place-card';
import { CategoryPipe } from '../../shareds/pipes/category-pipe';
import { FavoritesStore } from '../../shareds/stores/favorites';
import { PlacesStore } from '../../shareds/stores/places';
import { ActivatedRoute, Router } from '@angular/router';
import { Loader } from '../../components/loader/loader';
import { Place } from '../../models/place';
import { PlaceModal } from '../../components/place-modal/place-modal';
import { ErrorState } from '../../components/error-state/error-state';
import { EmptyState } from '../../components/empty-state/empty-state';

@Component({
  selector: 'app-places',
  imports: [PlaceCard, CategoryPipe, Loader, PlaceModal, ErrorState, EmptyState],
  templateUrl: './places.html',
  styleUrl: './places.css',
})

export class Places implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public store = inject(PlacesStore);
  public favoritesStore = inject(FavoritesStore);

  selectedPlace = signal<Place | null>(null);

  openDetails(place: Place): void {
    this.selectedPlace.set(place);
  }

  closeDetails(): void {
    this.selectedPlace.set(null);
  }

  categories = [
    'all',
    'hotel',
    'restaurant',
    'entertainment',
    'nature',
    'culture',
    'architecture',
    'spa',
  ];

  ngOnInit() {
    // загружаем избранное один раз при входе
    this.favoritesStore.loadFavorites();

    // подписываемся на изменение категории в URL
    this.route.queryParamMap.subscribe((params) => {
      const category = params.get('category') || 'all';
      this.store.loadPlaces(category);
    });
  }

  setCategory(category: string): void {
    this.router.navigate(['/places'], { queryParams: { category } });
  }

  isCategoryActive(category: string): boolean {
    const currentCategory = this.route.snapshot.queryParamMap.get('category');
    if (!currentCategory && category === 'all') {
      return true;
    }
    return currentCategory === category;
  }

  onToggleFavorite(placeId: string): void {
    this.favoritesStore.toggleFavorite(placeId);
  }

  reload(): void {
    const category = this.route.snapshot.queryParamMap.get('category') || 'all';
    this.store.loadPlaces(category);
  }

  getEmptyImage(): string {
    const category = this.route.snapshot.queryParamMap.get('category');
    if (!category || category === 'all') {
      return '/img/empty-box.png'; // Картинка коробки для "Все"
    }
    return '/img/empty.png'; // Картинка лупы для категорий
  }

  getEmptyTitle(): string {
    const category = this.route.snapshot.queryParamMap.get('category');
    if (!category || category === 'all') {
      return 'Здесь пока ничего нет';
    }
    return 'Ничего не найдено';
  }

  getEmptyDescription(): string {
    const category = this.route.snapshot.queryParamMap.get('category');
    if (!category || category === 'all') {
      return 'Мы добавим уникальные места позже';
    }
    return 'В этой категории пока нет уникальных мест';
  }
}
