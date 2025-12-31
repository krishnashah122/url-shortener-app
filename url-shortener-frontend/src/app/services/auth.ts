import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private tokenSubject = new BehaviorSubject<string | null>(this.getStoredToken());
  public token$ = this.tokenSubject.asObservable();

  constructor(private http: HttpClient) { }

  private getStoredToken(): string | null {
    const token = localStorage.getItem('JWT_TOKEN');
    return token ? JSON.parse(token) : null;
  }

  getToken(): string | null {
    return this.tokenSubject.value;
  }

  setToken(token: string): void {
    this.tokenSubject.next(token);
    localStorage.setItem('JWT_TOKEN', JSON.stringify(token));
  }

  clearToken(): void {
    this.tokenSubject.next(null);
    localStorage.removeItem('JWT_TOKEN');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${environment.backendUrl}/api/auth/public/login`, credentials, { responseType: 'text' });
  }

  register(userData: { username: string; email: string; password: string }): Observable<any> {
    return this.http.post(`${environment.backendUrl}/api/auth/public/register`, userData, { responseType: 'text' });
  }

  logout(): void {
    this.clearToken();
  }
}
