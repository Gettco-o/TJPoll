import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ErrorService } from '../../services/error.service';
import { PollService } from '../../services/poll.service';
import { StateService } from '../../services/state.service';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-create-poll',
  imports: [ReactiveFormsModule, RouterLink, AsyncPipe],
  templateUrl: './create-poll.component.html',
})
export class CreatePollComponent {
  private readonly pollService = inject(PollService);
  private readonly state = inject(StateService);

  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  

  readonly loading$ = this.state.loading$;

  readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(4)]],
    description: ['', [Validators.required, Validators.minLength(6)]],
    options: this.fb.array([
      this.fb.nonNullable.control('', Validators.required),
      this.fb.nonNullable.control('', Validators.required),
    ]),
  });

  get options(): FormArray {
    return this.form.controls.options;
  }

  addOption(): void {
    this.options.push(this.fb.nonNullable.control('', Validators.required));
  }

  removeOption(index: number): void {
    if (this.options.length <= 2) {
      return;
    }

    this.options.removeAt(index);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = {
      ...this.form.getRawValue(),
      options: this.form.controls.options.getRawValue().filter((option) => option.trim().length),
    };

    this.pollService.createPoll(payload).subscribe({
      next: (response) => {
        this.router.navigate(['/polls', response.data.id]);
      }
    })
  }
}
