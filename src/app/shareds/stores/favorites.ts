import { Injectable, inject, signal, computed } from '@angular/core';
import { PlacesRepository } from '../services/places';
import { Place } from '../../models/place';

@Injectable({
  providedIn: 'root',
})
export class FavoritesStore {
  private repository = inject(PlacesRepository);

  // состояния
  favorites = signal<Place[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  // вычисляемый сигнал для быстрой проверки
  favoriteIds = computed(() => this.favorites().map((f) => f.id));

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
    const isFav = this.favoriteIds().includes(placeId);

    if (isFav) {
      this.repository.removeFavorite(placeId).subscribe({
        next: () => {
          this.favorites.update((current) => current.filter((p) => p.id !== placeId));
        },
        error: () => alert('Ошибка при удалении из избранного'),
      });
    } else {
      this.repository.addFavorite(placeId).subscribe({
        next: (response) => {
          this.favorites.update((current) => [...current, response.place]);
        },
        error: () => alert('Ошибка при добавлении в избранное'),
      });
    }
  }

  isFavorite(placeId: string): boolean {
    return this.favoriteIds().includes(placeId);
  }

  count = computed(() => this.favorites().length);

  // повторная загрузка (для кнопки Retry)
  reload(): void {
    this.loadFavorites();
  }
}
