import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TooltipDirective } from '../../shareds/directives/tooltip';
import { PricePipe } from '../../shareds/pipes/price-pipe';
import { RatingPipe } from '../../shareds/pipes/rating-pipe';
import { CategoryPipe } from '../../shareds/pipes/category-pipe';
import { EMPTY_PLACE, Place } from '../../models/place';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-place-card',
  imports: [TooltipDirective, PricePipe, RatingPipe, CategoryPipe],
  templateUrl: './place-card.html',
  styleUrl: './place-card.css',
})
export class PlaceCard {
  readonly imagesBaseUrl = environment.imagesBaseUrl;

  @Input() place: Place = EMPTY_PLACE;
  @Input() isFavorite = false;
  @Output() toggleFavorite = new EventEmitter<string>();
  @Output() openDetails = new EventEmitter<Place>();

  onFavoriteClick(): void {
    this.toggleFavorite.emit(this.place.id);
  }

  onDetailsClick(): void {
    this.openDetails.emit(this.place);
  }
}
