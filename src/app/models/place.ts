export interface Place {
  id: string;
  name: string;
  category: string;
  city: string;
  country: string;
  rating: number | null;
  priceLevel: number | null;
  tags: string[];
  shortDescription: string;
  description: string;
  imageUrl: string;
  badge: string | null;
  latitude: number | null;
  longitude: number | null;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export const EMPTY_PLACE: Place = {
  id: '',
  name: '',
  category: '',
  city: '',
  country: '',
  rating: null,
  priceLevel: null,
  tags: [],
  shortDescription: '',
  description: '',
  imageUrl: '',
  badge: null,
  latitude: null,
  longitude: null,
  isPublished: false,
  createdAt: '',
  updatedAt: '',
};

export interface Favorite {
  id: string;
  placeId: string;
  createdAt: string;
}

export interface AddFavoriteResponse {
  favorite: Favorite;
  place: Place;
}

export interface RemoveFavoriteResponse {
  ok: boolean;
}
