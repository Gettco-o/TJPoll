import { Component, inject } from '@angular/core';
import { StatusService } from '../../services/status.service';
import { AsyncPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-status',
  imports: [AsyncPipe, CommonModule],
  templateUrl: './status.html',
})
export class Status {
  public statusS = inject(StatusService);
  status$ = this.statusS.status$;
}
