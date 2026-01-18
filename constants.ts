
import { Product, Category } from './types';

export const MOCK_CATEGORIES: Category[] = [
  { id: 1, name: 'Perfumes', count: 13 },
  { id: 2, name: 'Ropa', count: 21 },
  { id: 3, name: 'Accesorios', count: 41 },
  { id: 4, name: 'Zapatos', count: 10 }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Perfume myKingdom',
    price: 31400,
    imageUrl: 'https://picsum.photos/seed/perfume1/300/300'
  },
  {
    id: 2,
    name: 'Perfume Phantom',
    price: 68900,
    imageUrl: 'https://picsum.photos/seed/perfume2/300/300'
  },
  {
    id: 3,
    name: 'Zapatos Docker',
    price: 29700,
    imageUrl: 'https://picsum.photos/seed/shoes/300/300'
  },
  {
    id: 4,
    name: 'Poleron puma',
    price: 44700,
    imageUrl: 'https://picsum.photos/seed/hoodie/300/300'
  }
];
