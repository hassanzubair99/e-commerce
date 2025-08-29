'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useAppContext();

  if (wishlist.length === 0) {
    return (
      <div className="container text-center py-20">
        <h1 className="text-3xl font-bold font-headline">Your Wishlist is Empty</h1>
        <p className="mt-4 text-muted-foreground">
          Browse products and save your favorites to view them here later.
        </p>
        <Button asChild className="mt-8">
          <Link href="/products">Discover Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container py-8 md:py-12">
      <h1 className="text-3xl md:text-4xl font-bold font-headline text-center mb-8">
        My Wishlist
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
        {wishlist.map((product) => (
          <ProductCard key={product.id.toString()} product={product} />
        ))}
      </div>
    </div>
  );
}
