
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'jwt';

  constructor(private http: HttpClient, private router: Router) {}

  loginWithOAuth(provider: 'google' | 'facebook') {
    window.location.href = `http://localhost:8081/oauth2/authorization/${provider}`;
  }

  loginWithEmail(formData: any): Observable<any> {
    return this.http.post('http://localhost:8081/auth/login', formData);
  }

  signup(formData: any): Observable<any> {
    return this.http.post('http://localhost:8081/auth/signup', formData);
  }

  storeToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}


