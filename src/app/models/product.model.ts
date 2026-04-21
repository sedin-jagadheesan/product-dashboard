export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  stockCount: number;
  addedDate: Date | string;
  rating: number;
  category: string;
  imageUrl: string;
}