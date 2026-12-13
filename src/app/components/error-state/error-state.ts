import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-error-state',
  imports: [],
  templateUrl: './error-state.html',
  styleUrl: './error-state.css',
})
export class ErrorState {
  @Output() onRetry = new EventEmitter<void>();
}
