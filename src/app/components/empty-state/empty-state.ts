import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  imports: [RouterLink],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  @Input() image = './img/empty.png';
  @Input() title = 'Ничего не найдено';
  @Input() description = 'В этой категории пока нет уникальных мест';
  @Input() showButton = false;
}
