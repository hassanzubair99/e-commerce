import type { Product } from '@/lib/types';
import { unstable_cache as cache } from 'next/cache';

const API_URL_1 = 'https://api.escuelajs.co/api/v1/products';
const API_URL_2 = 'https://fakestoreapi.in/api/products';

const isValidImageUrl = (url: string): boolean => {
    try {
        const parsedUrl = new URL(url);
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif', '.webp'];
        return imageExtensions.some(ext => parsedUrl.pathname.toLowerCase().endsWith(ext));
    } catch (e) {
        return false;
    }
}

export const getProducts = cache(
  async (): Promise<Product[]> => {
    try {
      const [response1, response2] = await Promise.all([
        fetch(API_URL_1),
        fetch(API_URL_2)
      ]);

      if (!response1.ok) {
        console.error('Failed to fetch from escuelajs');
      }
      if (!response2.ok) {
        console.error('Failed to fetch from fakestoreapi');
      }

      const products1: any[] = response1.ok ? await response1.json() : [];
      const products2: any[] = response2.ok ? (await response2.json()).products : [];

      const normalizedProducts1: Product[] = products1.map((p: any) => ({
        ...p,
        id: `esc-${p.id}`,
        images: p.images
          .map((img: string) => img.replace(/[\["\]]/g, ''))
          .filter((img: string) => img.startsWith('https://') && isValidImageUrl(img)),
        stock: Math.floor(Math.random() * 100) + 1,
      }));

      const normalizedProducts2: Product[] = products2.map((p: any) => ({
        id: `fsa-${p.id}`,
        title: p.title,
        price: p.price,
        description: p.description,
        category: p.category, // This is a string
        images: [p.image].filter((img: string) => isValidImageUrl(img)),
        stock: p.stock ?? Math.floor(Math.random() * 50) + 1,
      }));
      
      const allProducts = [...normalizedProducts1, ...normalizedProducts2];
      return allProducts;

    } catch (error) {
      console.error('Error fetching products:', error);
      return [];
    }
  },
  ['products'],
  { revalidate: 3600 } // Revalidate every hour
);

export const getProduct = cache(
  async (id: string): Promise<Product | null> => {
    try {
      const products = await getProducts();
      const product = products.find((p) => p.id.toString() === id);
      return product || null;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      return null;
    }
  },
  ['product'],
  { revalidate: 3600 }
);

export const getCategories = cache(
  async (): Promise<string[]> => {
    try {
      const products = await getProducts();
      const categories = new Set(products.map(p => {
        if (typeof p.category === 'string') {
          return p.category;
        }
        return p.category.name;
      }));
      return Array.from(categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },
  ['categories'],
  { revalidate: 3600 }
);
