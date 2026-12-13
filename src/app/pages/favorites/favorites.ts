import { Component, inject, OnInit } from '@angular/core';
import { FavoritesStore } from '../../shareds/stores/favorites';
import { PlaceCard } from '../../components/place-card/place-card';
import { PlaceModal } from '../../components/place-modal/place-modal';
import { Loader } from '../../components/loader/loader';
import { EmptyState } from '../../components/empty-state/empty-state';
import { ErrorState } from '../../components/error-state/error-state';

@Component({
  selector: 'app-favorites',
  imports: [PlaceCard, PlaceModal, Loader, ErrorState, EmptyState],
  templateUrl: './favorites.html',
  styleUrl: './favorites.css',
})
export class Favorites implements OnInit {
  public favoritesStore = inject(FavoritesStore);

  selectedPlace: any = null;

  ngOnInit() {
    this.favoritesStore.loadFavorites();
  }

  onToggleFavorite(placeId: string): void {
    this.favoritesStore.toggleFavorite(placeId);
  }

  openDetails(place: any): void {
    this.selectedPlace = place;
  }

  closeDetails(): void {
    this.selectedPlace = null;
  }
}
