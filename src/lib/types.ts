export interface Category {
  id: number;
  name: string;
  image: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
  stock?: number; // The API doesn't provide stock, making it optional
}

export interface CartItem extends Product {
  quantity: number;
}
