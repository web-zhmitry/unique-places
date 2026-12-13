import { Component, inject, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FavoritesStore } from '../../shareds/stores/favorites';
import { AuthService } from '../../shareds/services/auth';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  public favoritesStore = inject(FavoritesStore);
  public authService = inject(AuthService);

  ngOnInit() {
    this.favoritesStore.loadFavorites();
  }

  onLogout(): void {
    this.authService.logout();
  }
}
