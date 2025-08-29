export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Product {
  id: number | string;
  title: string;
  price: number;
  description: string;
  category: Category | string; // Can be a string from fakestoreapi
  images: string[];
  stock?: number; 
}

export interface CartItem extends Product {
  quantity: number;
}
