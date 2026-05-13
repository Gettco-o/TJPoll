import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { StateService } from '../../services/state.service';
import { AsyncPipe } from '@angular/common';
import { States } from '../../common/states.enum';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink, AsyncPipe],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);
  
  private readonly authService = inject(AuthService);
  private readonly stateService = inject(StateService);

  private readonly router = inject(Router);

  readonly loading$ = this.stateService.loading$;

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    state: ['', [Validators.required]],
    adminRegistrationCode: [''],
  });

  get states() {
    return Object.values(States);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    let formValue = this.form.getRawValue();
    if (formValue.adminRegistrationCode === '') {
      const { adminRegistrationCode, ...formValueWithoutAdminCode } = formValue;
      this.send(formValueWithoutAdminCode);
      return;
    }
    this.send(formValue);
  }

  send(data: any) {
    this.authService.register(data).subscribe({
      next: () => void this.router.navigateByUrl('/dashboard'),
    });
  }
}
