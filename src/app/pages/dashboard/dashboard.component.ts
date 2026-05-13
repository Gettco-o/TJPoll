import { AsyncPipe, DatePipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { PollService } from '../../services/poll.service';
import { StateService } from '../../services/state.service';

@Component({
  selector: 'app-dashboard',
  imports: [ RouterLink, AsyncPipe],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly pollService = inject(PollService);
  private readonly state = inject(StateService);
  readonly authService = inject(AuthService);

  readonly polls$ = this.state.activePolls$;
  readonly loading$ = this.state.loading$;  
  readonly user = this.authService.currentUser();

  ngOnInit(): void {
    this.pollService.getActivePolls().subscribe();
  }
}
