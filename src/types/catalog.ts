export type ProductCategory = 'audio' | 'gaming' | 'office' | 'smart-home';

export interface Category {
  id: ProductCategory;
  name: string;
  description: string;
  image: string;
  accent: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  stock: number;
  featured: boolean;
  badge?: 'Nuevo' | 'Top ventas' | 'Oferta limitada';
  images: string[];
  specs: string[];
  tags: string[];
  shippingDays: string;
}

export interface TrustMetric {
  label: string;
  value: string;
}
