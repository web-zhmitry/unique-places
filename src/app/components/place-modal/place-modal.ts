import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TooltipDirective } from '../../shareds/directives/tooltip';
import { PricePipe } from '../../shareds/pipes/price-pipe';
import { RatingPipe } from '../../shareds/pipes/rating-pipe';
import { CategoryPipe } from '../../shareds/pipes/category-pipe';
import { EMPTY_PLACE, Place } from '../../models/place';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-place-modal',
  imports: [TooltipDirective, PricePipe, RatingPipe, CategoryPipe],
  templateUrl: './place-modal.html',
  styleUrl: './place-modal.css',
})
export class PlaceModal {
  readonly imagesBaseUrl = environment.imagesBaseUrl;

  @Input() place: Place = EMPTY_PLACE;
  @Input() isFavorite = false;
  @Output() close = new EventEmitter<void>();
  @Output() toggleFavorite = new EventEmitter<string>();

  onClose(): void {
    this.close.emit();
  }

  onFavoriteClick(): void {
    this.toggleFavorite.emit(this.place.id);
  }
}
