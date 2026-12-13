import { Injectable, inject, signal } from '@angular/core';
import { PlacesRepository } from '../services/places';
import { Place } from '../../models/place';

@Injectable({
  providedIn: 'root',
})

export class PlacesStore {
  private repository = inject(PlacesRepository);

  // состояния
  places = signal<Place[]>([]);
  loading = signal<boolean>(false);
  error = signal<string | null>(null);

  loadPlaces(category: string = 'all'): void {
    this.loading.set(true);
    this.error.set(null);

    this.repository.getPlaces(category).subscribe({
      next: (response) => {
        this.places.set(response.items);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set('Не удалось загрузить места. Проверьте соединение.');
        this.loading.set(false);
      },
    });
  }
}
