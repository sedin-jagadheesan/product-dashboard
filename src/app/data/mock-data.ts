import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 50000,
    description: 'Good laptop',
    stockCount: 5,
    addedDate: new Date(),
    rating: 3
  }
];