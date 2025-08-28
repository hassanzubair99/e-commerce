import type { Product } from '@/lib/types';
import { unstable_cache as cache } from 'next/cache';

const API_URL = 'https://api.escuelajs.co/api/v1/products';

const isValidImageUrl = (url: string): boolean => {
    try {
        const parsedUrl = new URL(url);
        const imageExtensions = ['.jpg', '.jpeg', '.png', '.gif'];
        return imageExtensions.some(ext => parsedUrl.pathname.toLowerCase().endsWith(ext));
    } catch (e) {
        return false;
    }
}

export const getProducts = cache(
  async (): Promise<Product[]> => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      const products: Product[] = await response.json();
      
      // The API returns image URLs that are not properly formatted JSON strings.
      // This will clean up the image URLs and filter for valid ones.
      return products.map(p => ({
        ...p,
        images: p.images
          .map(img => img.replace(/[\["\]]/g, ''))
          .filter(img => img.startsWith('https://') && isValidImageUrl(img)),
        // The API doesn't provide stock, so we'll mock it for now.
        stock: Math.floor(Math.random() * 100) + 1,
      }));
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
      const categories = new Set(products.map(p => p.category.name));
      return Array.from(categories);
    } catch (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
  },
  ['categories'],
  { revalidate: 3600 }
);
