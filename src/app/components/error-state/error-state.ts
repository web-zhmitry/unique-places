import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  templateUrl: './error-state.html',
  styleUrl: './error-state.css',
})
export class ErrorState {
  @Input() compact = false;
  @Input() image = './img/error-found.png';
  @Output() onRetry = new EventEmitter<void>();
}
