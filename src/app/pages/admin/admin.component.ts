import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Poll } from '../../models/poll.model';
import { ErrorService } from '../../services/error.service';
import { PollService } from '../../services/poll.service';
import { StateService } from '../../services/state.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [RouterLink, AsyncPipe],
  templateUrl: './admin.component.html',
})
export class AdminComponent {
  private readonly pollService = inject(PollService);
  private readonly state = inject(StateService);

  readonly polls$ = this.state.polls$;
  readonly loading$ = this.state.loading$;

  readonly activeCount = this.state.activePollsCount$;

  ngOnInit(): void {
    this.pollService.getPolls().subscribe();
  }

  closePoll(pollId: number): void {
    this.pollService.closePoll(pollId).subscribe();
  }

  deletePoll(pollId: number): void {
    this.pollService.deletePoll(pollId).subscribe();
  }
}
