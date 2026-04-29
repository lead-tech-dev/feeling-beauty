export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string; // category slug
  price: number;
  comparePrice?: number;
  currency: string;
  image: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  description: string;
  features?: string[];
  ingredients?: string;
  isBestSeller?: boolean;
  isNew?: boolean;
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
}

export interface Brand {
  slug: string;
  name: string;
  origin?: string;
  description?: string;
}

export interface CartItem extends Product {
  quantity: number;
}
