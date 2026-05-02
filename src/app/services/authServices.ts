import { Injectable, computed, inject, signal } from '@angular/core';
import { LoginModel, LoginResponse } from '../models/loginModel';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private tokenSignal = signal<string | null>(
    typeof window !== 'undefined' ? localStorage.getItem('token') : null,
  );

  isLoggedIn = computed(() => !!this.tokenSignal());

  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/api/auth';

  login(datos: LoginModel): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, datos);
  }

  saveSession(resp: LoginResponse): void {
    localStorage.setItem('token', resp.token);
    localStorage.setItem('usuario', JSON.stringify(resp.user));
    localStorage.setItem('rol', resp.role);

    this.tokenSignal.set(resp.token);
  }

  updateToken(token: string): void {
    if (typeof window === 'undefined' || !token.trim()) {
      return;
    }

    localStorage.setItem('token', token);
    this.tokenSignal.set(token);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    localStorage.removeItem('rol');
    this.tokenSignal.set(null);
  }

  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  }

  getUsuario(): string | null {
    return localStorage.getItem('usuario');
  }

  getUsuarioData(): LoginResponse['user'] | null {
    if (typeof window === 'undefined') {
      return null;
    }

    const usuario = localStorage.getItem('usuario');
    if (!usuario) {
      return null;
    }

    try {
      return JSON.parse(usuario) as LoginResponse['user'];
    } catch {
      return null;
    }
  }
}
