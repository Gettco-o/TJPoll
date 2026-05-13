import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, catchError, Observable, tap } from 'rxjs';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../models/auth.model';
import { environment } from '../../environments/environment';
import { ErrorService } from './error.service';
import { StateService } from './state.service';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private readonly baseUrl = `${environment.apiUrl}/auth`;

  private errorHandler = inject(ErrorService);
  private state = inject(StateService);

  private authState = new BehaviorSubject<boolean>(this.tokenExists());
  isAuthenticated$ = this.authState.asObservable();

  login(body: LoginRequest): Observable<AuthResponse> {
    this.state.setLoading(true);
    return this.http.post<AuthResponse>(`${this.baseUrl}/login`, body)
    .pipe(
      tap((response) => {
        if (response.success) {
          sessionStorage.setItem('access_token', response.data.accessToken);
          sessionStorage.setItem('user', JSON.stringify(response.data.user));
          this.authState.next(true);
          this.state.setSuccess('Logged in successfully.');
          this.state.setLoading(false);
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    );
  }

  register(body: RegisterRequest): Observable<AuthResponse> {
    this.state.setLoading(true);
    return this.http.post<AuthResponse>(`${this.baseUrl}/signup`, body)
      .pipe(
        tap((response) => {
          if (response.success) {
            this.state.setSuccess('Account created successfully.');
          }
          this.state.setLoading(false);
          console.log(response);
        }),
        catchError(err => this.errorHandler.handleError(err))
      );
  }

  logout(): void {
    sessionStorage.removeItem('access_token');
    sessionStorage.removeItem('user');
    this.authState.next(false);
    this.state.setSuccess('Logged out successfully.');
  }

  currentUser(): User | null {
    const userJson = sessionStorage.getItem('user');
    return userJson ? JSON.parse(userJson) : null;
  }

  isLoggedIn(): boolean {
    return this.tokenExists();
  }

  isAdmin(): boolean {
    const user = this.currentUser();
    return user?.role === 'ADMIN';
  }

  private tokenExists(): boolean {
    return !!sessionStorage.getItem('access_token');
  }
}
