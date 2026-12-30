import { Injectable, computed, inject, signal } from '@angular/core';
import { PlacesRepository } from '../services/places';
import { Place } from '../../models/place';

@Injectable({
  providedIn: 'root',
})
export class FavoritesStore {
  private repository = inject(PlacesRepository);
  private favoriteIds = computed(() => new Set(this.favorites().map((place) => place.id)));

  favorites = signal<Place[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  count = computed(() => this.favorites().length);

  loadFavorites(): void {
    this.loading.set(true);
    this.error.set(null);

    this.repository.getFavorites().subscribe({
      next: (response) => {
        this.favorites.set(response.items);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Не удалось загрузить избранное');
        this.loading.set(false);
      },
    });
  }

  toggleFavorite(placeId: string): void {
    if (this.isFavorite(placeId)) {
      this.repository.removeFavorite(placeId).subscribe({
        next: () => {
          this.favorites.update((current) => current.filter((place) => place.id !== placeId));
        },
        error: () => alert('Ошибка при удалении из избранного'),
      });
      return;
    }

    this.repository.addFavorite(placeId).subscribe({
      next: (response) => {
        this.favorites.update((current) => [...current, response.place]);
      },
      error: () => alert('Ошибка при добавлении в избранное'),
    });
  }

  isFavorite(placeId: string): boolean {
    return this.favoriteIds().has(placeId);
  }
}
