import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class StatusService {
  private message = new BehaviorSubject<{status: string, text: string} | null>(null);
  status$ = this.message.asObservable();

  setStatus(status: string, text: string) {
    this.message.next({status, text});

    setTimeout(() => {
      this.clearStatus();
    }, 5000);
  }

  clearStatus() {
    this.message.next(null);
  }
}
