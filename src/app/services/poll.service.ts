import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { catchError, Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreatePollRequest, Poll, PollResponse, ResultResponse, SinglePollResponse } from '../models/poll.model';
import { StateService } from './state.service';
import { ErrorService } from './error.service';

@Injectable({
  providedIn: 'root',
})
export class PollService {
  private readonly http = inject(HttpClient);

  private state = inject(StateService);
  private errorHandler = inject(ErrorService);

  private readonly baseUrl = `${environment.apiUrl}/polls`;

  getPolls(): Observable<PollResponse> {
    this.state.setLoading(true);
    return this.http.get<PollResponse>(this.baseUrl)
    .pipe(
      tap((response: PollResponse) => {
        if (response.success) {
          //this.state.setSuccess('Polls loaded successfully');
          this.state.setPolls(response.data);
          this.state.setLoading(false);
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    );
    
  }

  getActivePolls(): Observable<PollResponse> {
    this.state.setLoading(true);
    return this.http.get<PollResponse>(`${this.baseUrl}/active`)
    .pipe(
      tap((response: PollResponse) => {
        if (response.success) {
          //this.state.setSuccess('Active polls loaded successfully');
          this.state.setActivePolls(response.data);
          this.state.setLoading(false);
        }
      }),
      catchError(err => this.errorHandler.handleError(err))
    );
  }

  getPoll(id: number): Observable<SinglePollResponse> {
    this.state.setLoading(true);
    return this.http.get<SinglePollResponse>(`${this.baseUrl}/${id}`)
      .pipe(
        tap((response) => {
          this.state.setCurrentPoll(response.data);
          //this.state.setSuccess('Poll loaded successfully');
          this.state.setLoading(false);
        }),
        catchError(err => this.errorHandler.handleError(err))
      );
  }

  createPoll(body: CreatePollRequest): Observable<SinglePollResponse> {
    this.state.setLoading(true);
    return this.http.post<SinglePollResponse>(this.baseUrl, body)
      .pipe(
        tap((response) => {
          if (response.success) {
            this.state.setSuccess(`Poll ${response.data.title} created successfully`);
            this.state.addPoll(response.data);
            this.state.setLoading(false);
          }
         }
        ),
        catchError(err => this.errorHandler.handleError(err))
      )
  }

  deletePoll(pollId: number) {
    return this.http.delete(`${this.baseUrl}/${pollId}`)
    .pipe(
      tap(() => {
        this.state.deletePoll(pollId);
        this.state.setSuccess('Poll deleted successfully');
      }),
      catchError(err => this.errorHandler.handleError(err))
    );
  }

  closePoll(pollId: number) {
    return this.http.patch<SinglePollResponse>(`${this.baseUrl}/${pollId}/close`, {})
    .pipe(
      tap((response) => {
        this.state.closePoll(response.data);
        this.state.setSuccess('Poll closed successfully');
      }),
      catchError(err => this.errorHandler.handleError(err))
    )
  }

  getResults(pollId: number, state?: string): Observable<ResultResponse> {
    const url = state ? `${this.baseUrl}/${pollId}/results?state=${state}` : `${this.baseUrl}/${pollId}/results`;
    return this.http.get<ResultResponse>(url)
      .pipe(
        tap((response) => {
          if (response.success) {
            this.state.setResults(response.data);
            //this.state.setSuccess('Results loaded successfully');
          }
        }),
        catchError(err => this.errorHandler.handleError(err))
      )
  }
}
