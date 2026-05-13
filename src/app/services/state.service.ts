import { inject, Injectable } from '@angular/core';
import { BehaviorSubject, map } from 'rxjs';
import { StatusService } from './status.service';
import { Poll, Result } from '../models/poll.model';
import { Vote } from '../models/vote.model';

@Injectable({
  providedIn: 'root',
})
export class StateService {
  private status = inject(StatusService);

  private _error$ = new BehaviorSubject<string | null>(null);
  private _loading$ = new BehaviorSubject<boolean>(false);
  private _polls$ = new BehaviorSubject<Poll[]>([]);
  private _activePolls$ = new BehaviorSubject<Poll[]>([]);
  private _currentPoll$ = new BehaviorSubject<Poll | null>(null);
  private _myVotes$ = new BehaviorSubject<Vote[]>([]);
  private _results$ = new BehaviorSubject<Result>({} as Result)

  readonly error$ = this._error$.asObservable();
  readonly loading$ = this._loading$.asObservable();
  readonly polls$ = this._polls$.asObservable();
  readonly activePolls$ = this._activePolls$.asObservable();
  readonly currentPoll$ = this._currentPoll$.asObservable();
  readonly myVotes$ = this._myVotes$.asObservable();
  readonly results$ = this._results$.asObservable();

  readonly activePollsCount$ = this.polls$.pipe(map(polls => polls.filter(poll => poll.status === 'ACTIVE').length));



  setError(message: string | null) {
    this._error$.next(message);
    this.status.setStatus('error', message ?? 'An error occurred');
  }

  setSuccess(message: string) {
    this._error$.next(null);
    this.status.setStatus('success', message);
  }

  setLoading(isLoading: boolean) {
    this._loading$.next(isLoading);
  }

  setPolls(polls: Poll[]): void {
    this._polls$.next(Array.isArray(polls) ? [...polls] : []);
  }

  setActivePolls(polls: Poll[]): void {
    this._activePolls$.next(Array.isArray(polls) ? [...polls] : []);
  }

  addPoll(poll: Poll): void {
    const polls = this._polls$.getValue();
    const updatedPolls = [...polls, poll];
    this._polls$.next(updatedPolls);
  }

  setCurrentPoll(poll: Poll | null) {
    this._currentPoll$.next(poll);
  }

  closePoll(updatedPoll: Poll) {
    const polls = this._polls$.getValue();
    const index = polls.findIndex(p => p.id === updatedPoll.id);
    if (index !== -1) {
      const updatedPolls = [...polls];
      updatedPolls[index] = updatedPoll;
      this._polls$.next(updatedPolls);
    }
  }
  
  deletePoll(pollId: number) {
    const polls = this._polls$.getValue();
    const updatedPolls = polls.filter(p => p.id !== pollId);
    this._polls$.next(updatedPolls);
  }

  setMyVotes(votes: Vote[]) {
    this._myVotes$.next(Array.isArray(votes) ? [...votes] : []);
  }

  setResults(results: Result) {
    this._results$.next(results);
  }
}

