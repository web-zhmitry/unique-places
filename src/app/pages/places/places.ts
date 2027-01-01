import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmptyState } from '../../components/empty-state/empty-state';
import { ErrorState } from '../../components/error-state/error-state';
import { Loader } from '../../components/loader/loader';
import { PlaceCard } from '../../components/place-card/place-card';
import { PlaceModal } from '../../components/place-modal/place-modal';
import { Place } from '../../models/place';
import { CATEGORIES, CategoryPipe } from '../../shareds/pipes/category-pipe';
import { FavoritesStore } from '../../shareds/stores/favorites';
import { PlacesStore } from '../../shareds/stores/places';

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
  category = signal('all');
  categories = CATEGORIES;

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const category = params.get('category') || 'all';
      this.category.set(category);
      this.store.loadPlaces(category);
    });
  }

  openDetails(place: Place): void {
    this.selectedPlace.set(place);
  }

  closeDetails(): void {
    this.selectedPlace.set(null);
  }

  setCategory(category: string): void {
    this.router.navigate(['/places'], { queryParams: { category } });
  }

  isCategoryActive(category: string): boolean {
    return this.category() === category;
  }

  onToggleFavorite(placeId: string): void {
    this.favoritesStore.toggleFavorite(placeId);
  }

  reload(): void {
    this.store.loadPlaces(this.category());
  }

  getEmptyImage(): string {
    return this.category() === 'all' ? './img/empty-box.png' : './img/empty.png';
  }

  getEmptyTitle(): string {
    return this.category() === 'all' ? 'Здесь пока ничего нет' : 'Ничего не найдено';
  }

  getEmptyDescription(): string {
    return this.category() === 'all'
      ? 'Мы добавим уникальные места позже'
      : 'В этой категории пока нет уникальных мест';
  }
}
