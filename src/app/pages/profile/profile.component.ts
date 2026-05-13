import { Component, inject } from '@angular/core';
import { User } from '../../models/auth.model';
import { AuthService } from '../../services/auth.service';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-profile',
  imports: [DatePipe, RouterLink],
  templateUrl: './profile.component.html',
})
export class ProfileComponent {
  private readonly authService = inject(AuthService);
  user!: User;

  ngOnInit() {
    this.user = this.authService.currentUser()!;
  }
}
