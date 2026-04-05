import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Mumbai Monsoon Trench',
    price: 12500,
    category: 'Men',
    description: 'A lightweight, water-resistant trench coat designed for the urban commute. Minimalist silhouette with premium hardware.',
    images: [
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1544022613-e879712d7733?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Sand', 'Black', 'Olive'],
    isFeatured: true,
    isNew: true,
    reviews: [
      { id: 'r1', user: 'Arjun K.', rating: 5, comment: 'Perfect for the rains. Very stylish.', date: '2024-03-15' }
    ]
  },
  {
    id: '2',
    name: 'Silk Linen Saree Gown',
    price: 24000,
    category: 'Women',
    description: 'A modern take on traditional elegance. Hand-woven silk linen blend with a contemporary draped silhouette.',
    images: [
      'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Midnight Blue'],
    isFeatured: true,
    reviews: []
  },
  {
    id: '3',
    name: 'Urban Minimalist Tote',
    price: 8500,
    category: 'Accessories',
    description: 'Full-grain leather tote with a dedicated laptop compartment. Built for the modern professional.',
    images: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['One Size'],
    colors: ['Tan', 'Black'],
    reviews: []
  },
  {
    id: '4',
    name: 'Bandra Breeze Linen Shirt',
    price: 4200,
    category: 'Men',
    description: 'Breathable 100% organic linen shirt. Relaxed fit for the coastal humidity.',
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['M', 'L', 'XL'],
    colors: ['White', 'Sky Blue', 'Sage'],
    isNew: true,
    reviews: []
  },
  {
    id: '5',
    name: 'Colaba Culottes',
    price: 5800,
    category: 'Women',
    description: 'High-waisted wide-leg trousers in a premium cotton-twill blend. Versatile for day and night.',
    images: [
      'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['XS', 'S', 'M'],
    colors: ['Black', 'Beige'],
    reviews: []
  },
  {
    id: '6',
    name: 'Marine Drive Sunglasses',
    price: 3500,
    category: 'Accessories',
    description: 'Handcrafted acetate frames with polarized lenses. Classic aviator reimagined.',
    images: [
      'https://images.unsplash.com/photo-1511499767390-a7335958beba?auto=format&fit=crop&q=80&w=800'
    ],
    sizes: ['One Size'],
    colors: ['Tortoise', 'Black'],
    reviews: []
  }
];
