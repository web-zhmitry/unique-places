import { Pipe, PipeTransform } from '@angular/core';

export const CATEGORIES = [
  'all',
  'hotel',
  'restaurant',
  'entertainment',
  'nature',
  'culture',
  'architecture',
  'spa',
];

export const CATEGORY_LABELS: Record<string, string> = {
  hotel: 'Отель',
  restaurant: 'Ресторан',
  entertainment: 'Развлечения',
  nature: 'Природа',
  culture: 'Культура',
  architecture: 'Архитектура',
  spa: 'СПА и релакс',
};

@Pipe({ name: 'category' })
export class CategoryPipe implements PipeTransform {
  transform(value: string): string {
    return CATEGORY_LABELS[value] || value;
  }
}
