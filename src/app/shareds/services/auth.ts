import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { LoginCredentials, LoginResponse } from '../../models/auth';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = `${environment.apiBaseUrl}/api`;

  private _accessToken = signal<string | null>(null);
  private _refreshToken = signal<string | null>(localStorage.getItem('refreshToken'));
  private _isAuthenticated = signal(false);

  accessToken = this._accessToken.asReadonly();
  isAuthenticated = this._isAuthenticated.asReadonly();

  login(credentials: LoginCredentials): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap((response) => {
        this._accessToken.set(response.accessToken);
        this._refreshToken.set(response.refreshToken);
        localStorage.setItem('refreshToken', response.refreshToken);
        this._isAuthenticated.set(true);
      }),
    );
  }

  refresh(): Observable<{ accessToken: string }> {
    const refreshToken = this._refreshToken();
    return this.http
      .post<{ accessToken: string }>(`${this.apiUrl}/auth/refresh`, { refreshToken })
      .pipe(
        tap((response) => {
          this._accessToken.set(response.accessToken);
        }),
      );
  }

  logout(): void {
    const refreshToken = this._refreshToken();
    this.http.post(`${this.apiUrl}/auth/logout`, { refreshToken }).subscribe({
      error: () => {},
    });
    this.clearSession();
  }

  private clearSession(): void {
    this._accessToken.set(null);
    this._refreshToken.set(null);
    this._isAuthenticated.set(false);
    localStorage.removeItem('refreshToken');
    this.router.navigate(['/login']);
  }

  initializeAuth(): Promise<void> {
    const refreshToken = this._refreshToken();

    if (!refreshToken) {
      return Promise.resolve();
    }

    return new Promise((resolve) => {
      this.refresh().subscribe({
        next: () => {
          this._isAuthenticated.set(true);
          resolve();
        },
        error: () => {
          this.clearSession();
          resolve();
        },
      });
    });
  }
}
