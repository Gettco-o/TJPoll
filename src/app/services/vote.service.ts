import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { catchError, Observable, tap } from 'rxjs';
import { myVotesResponse, voteResponse } from '../models/vote.model';
import { StateService } from './state.service';
import { ErrorService } from './error.service';

@Injectable({
  providedIn: 'root',
})
export class VoteService {

  private readonly http = inject(HttpClient);

  private readonly baseUrl = `${environment.apiUrl}/votes`;

  private state = inject(StateService);
  private errorHandler = inject(ErrorService);

  vote(pollId: number, optionId: number): Observable<voteResponse>  {
    return this.http.post<voteResponse>(`${this.baseUrl}`, {pollId, optionId})
    .pipe(
      tap((response) => {
        if (response.success) {
          this.state.setSuccess(`Vote submitted on ${response.data.poll.title}`)
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    )
  }

  myVotes(): Observable<myVotesResponse> {
    return this.http.get<myVotesResponse>(`${this.baseUrl}/me`)
    .pipe(
      tap((response) => {
        if (response.success) {
          this.state.setMyVotes(response.data);
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    )
  }

  updateVote(voteId: number, optionId: number): Observable<voteResponse> {
    return this.http.patch<voteResponse>(`${this.baseUrl}/${voteId}`, {optionId})
    .pipe(
      tap((response) => {
        if (response.success) {
          this.state.setSuccess(`Vote updated on ${response.data.poll.title}`)
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    )
  }
}
