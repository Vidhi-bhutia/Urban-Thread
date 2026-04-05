export type Category = 'All' | 'New Arrivals' | 'Men' | 'Women' | 'Accessories' | 'Collections';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  reviews: Review[];
  isFeatured?: boolean;
  isNew?: boolean;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export type Page = 'home' | 'shop' | 'product' | 'cart' | 'wishlist' | 'account' | 'checkout';
