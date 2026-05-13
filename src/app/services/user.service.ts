import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { StateService } from './state.service';
import { ErrorService } from './error.service';
import { catchError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.apiUrl}/users`;

  private state = inject(StateService);
  private errorHandler = inject(ErrorService);

  /* myProfile() {
    return this.http.get(`${this.baseUrl}/me`)
    .pipe(
      tap((response: any) => {
        if (response.success) {
          this.state.setCurrentUser(response.data);
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    )
  } */
}
