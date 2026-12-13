import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-empty-state',
  imports: [RouterModule],
  templateUrl: './empty-state.html',
  styleUrl: './empty-state.css',
})
export class EmptyState {
  @Input() image: string = '/img/empty.png'; // картинка по умолчанию
  @Input() title: string = 'Ничего не найдено';
  @Input() description: string = 'В этой категории пока нет уникальных мест';
  @Input() showButton: boolean = false; // показывать ли кнопку
}
