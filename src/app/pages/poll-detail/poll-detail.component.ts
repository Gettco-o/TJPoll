import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Poll, Result } from '../../models/poll.model';
import { PollService } from '../../services/poll.service';
import { StateService } from '../../services/state.service';
import { VoteService } from '../../services/vote.service';
import { AuthService } from '../../services/auth.service';
import { map, Observable } from 'rxjs';
import { Vote } from '../../models/vote.model';
import { States } from '../../common/states.enum';

@Component({
  selector: 'app-poll-detail',
  imports: [AsyncPipe, DatePipe, ReactiveFormsModule, RouterLink],
  templateUrl: './poll-detail.component.html',
})
export class PollDetailComponent {
  private readonly pollService = inject(PollService);
  private readonly state = inject(StateService);
  private readonly voteService = inject(VoteService);
  private readonly authService = inject(AuthService);

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly poll$ = this.state.currentPoll$;
  readonly loading$ = this.state.loading$;
  readonly isSubmitting = signal(false);
  readonly isAdmin = this.authService.isAdmin();
  readonly results$ = this.state.results$;

  myVote!: Vote;

  readonly form = this.fb.nonNullable.group({
    optionId: [0, Validators.required],
  });

  route = inject(ActivatedRoute);

  get states() {
    return Object.values(States);
  }

  ngOnInit(): void {
    this.pollService.getPoll(this.id).subscribe();
    if (this.isAdmin) {
      this.form.get('optionId')?.disable();

      this.pollService.getResults(this.id).subscribe();
    }
    else {
      this.voteService.myVotes().subscribe({
        next: (response) => {
          if (response.success) {
            const myVote = response.data.find(vote => vote.pollId === this.id);
            if (myVote) {
              this.myVote = myVote;
              this.form.patchValue({ optionId: myVote.optionId });
              //this.form.get('optionId')?.disable();
            }
          }
        },
      });
    }
  }

  get id() {
    return Number(this.route.snapshot.paramMap.get('id'));
  }

  submitVote() {
    if (this.myVote) {
      this.updateVote();
    } else {
      this.addVote(this.id);
    }
  }

  addVote(pollId: number): void {

    this.isSubmitting.set(true);
    this.voteService.vote(pollId, this.form.getRawValue().optionId).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
        void this.router.navigateByUrl(returnUrl);
      },
      error: () => {
        this.isSubmitting.set(false);
      }

    })    
  }

  updateVote() {
      this.isSubmitting.set(true);
      this.voteService.updateVote(this.myVote.id, this.form.getRawValue().optionId).subscribe({
        next: () => {
          this.isSubmitting.set(false);
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
          void this.router.navigateByUrl(returnUrl);
        },
        error: () => {
          this.isSubmitting.set(false);
        }
  
      })
    }

    filterByState(state: string) {
      (!state || state=="") ?
      this.pollService.getResults(this.id).subscribe()
      : this.pollService.getResults(this.id, state).subscribe();
    }

}
