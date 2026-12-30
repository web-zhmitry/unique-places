import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AddFavoriteResponse, Place, RemoveFavoriteResponse } from '../../models/place';
import { environment } from '../../../environments/environment';

interface PlacesResponse {
  items: Place[];
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class PlacesRepository {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiBaseUrl}/api/places`;
  private favoritesUrl = `${environment.apiBaseUrl}/api/favorites`;

  getPlaces(category?: string): Observable<PlacesResponse> {
    let params = new HttpParams();
    if (category && category !== 'all') {
      params = params.set('category', category);
    }
    return this.http.get<PlacesResponse>(this.apiUrl, { params });
  }

  addFavorite(placeId: string): Observable<AddFavoriteResponse> {
    return this.http.post<AddFavoriteResponse>(this.favoritesUrl, { placeId });
  }

  removeFavorite(placeId: string): Observable<RemoveFavoriteResponse> {
    return this.http.delete<RemoveFavoriteResponse>(`${this.favoritesUrl}/${placeId}`);
  }

  getFavorites(): Observable<PlacesResponse> {
    return this.http.get<PlacesResponse>(this.favoritesUrl);
  }
}
