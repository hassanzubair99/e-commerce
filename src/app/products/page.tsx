import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Metadata } from 'next';
import { getProducts, getCategories } from '@/services/product-service';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

const ProductCard = dynamic(() => import('@/components/ProductCard'), {
  loading: () => <Skeleton className="w-full h-[350px]" />,
});

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our collection of high-quality products.',
};

type SearchParams = {
  category?: string;
  sort?: string;
};

export default async function ProductsPage({ searchParams }: { searchParams: SearchParams }) {

  let products = await getProducts();

  if (searchParams.category) {
    products = products.filter(p => {
      const categoryName = typeof p.category === 'string' ? p.category : p.category.name;
      return categoryName === searchParams.category;
    });
  }

  if (searchParams.sort) {
    switch (searchParams.sort) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        products.sort((a, b) => a.title.localeCompare(b.title));
        break;
    }
  }

  const categories = await getCategories();
  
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
        <p className="text-sm text-muted-foreground">{products.length} products</p>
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
        {products.map((product) => (
          <Suspense key={product.id} fallback={<Skeleton className="w-full h-[350px]" />}>
            <ProductCard product={product} />
          </Suspense>
        ))}
      </div>
    </div>
  );
}
