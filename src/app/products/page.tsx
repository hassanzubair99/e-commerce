import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our collection of high-quality products.',
};

type SearchParams = {
  category?: string;
  sort?: string;
};

export default function ProductsPage({ searchParams }: { searchParams: SearchParams }) {

  let filteredProducts = [...products];

  if (searchParams.category) {
    filteredProducts = filteredProducts.filter(p => p.category === searchParams.category);
  }

  if (searchParams.sort) {
    switch (searchParams.sort) {
      case 'price-asc':
        filteredProducts.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filteredProducts.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }
  }

  const categories = [...new Set(products.map(p => p.category))];

  // We are not implementing the filtering logic for this UI-only version
  // This is a placeholder for how it could be implemented with query params
  
  return (
    <div className="container py-8 md:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline tracking-tight">
          {searchParams.category ? searchParams.category : 'All Products'}
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Discover your next favorite item in our curated collection.
        </p>
      </div>

      <div className="flex justify-between items-center mb-8">
        <p className="text-sm text-muted-foreground">{filteredProducts.length} products</p>
        <div className="flex gap-4">
          {/* <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
            </SelectContent>
          </Select> */}
           <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
               <SelectItem value="name-asc">Alphabetically, A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
