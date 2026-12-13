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

  title?: string;
  image?: string;
  location?: string;
  priceCategory?: number;
  expanded?: boolean;
}
