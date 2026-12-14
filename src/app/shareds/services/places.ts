import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Place, AddFavoriteResponse, RemoveFavoriteResponse } from '../../models/place';

@Injectable({
  providedIn: 'root',
})
export class PlacesRepository {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/places';

  getPlaces(category?: string): Observable<{ items: Place[]; total: number }> {
    let params = new HttpParams();
    if (category && category !== 'all') {
      params = params.set('category', category);
    }
    return this.http.get<{ items: Place[]; total: number }>(this.apiUrl, { params });
  }

  addFavorite(placeId: string): Observable<AddFavoriteResponse> {
    return this.http.post<AddFavoriteResponse>(this.apiUrl.replace('/places', '/favorites'), {
      placeId,
    });
  }

  removeFavorite(placeId: string): Observable<RemoveFavoriteResponse> {
    return this.http.delete<RemoveFavoriteResponse>(
      `${this.apiUrl.replace('/places', '/favorites')}/${placeId}`,
    );
  }

  getFavorites(): Observable<{ items: Place[]; total: number }> {
    return this.http.get<{ items: Place[]; total: number }>(
      this.apiUrl.replace('/places', '/favorites'),
    );
  }
}
