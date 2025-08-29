import {z} from 'zod';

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

export const PersonalizeHomepageInputSchema = z.object({
  browsingHistory: z
    .array(z.string())
    .describe('A list of product titles the user has recently viewed.'),
  allProductIds: z
    .array(z.string())
    .describe('A list of all possible product IDs to choose from.'),
});
export type PersonalizeHomepageInput = z.infer<
  typeof PersonalizeHomepageInputSchema
>;

export const PersonalizeHomepageOutputSchema = z.object({
  recommendedProductIds: z
    .array(z.string())
    .describe('A list of recommended product IDs.'),
});
export type PersonalizeHomepageOutput = z.infer<
  typeof PersonalizeHomepageOutputSchema
>;
