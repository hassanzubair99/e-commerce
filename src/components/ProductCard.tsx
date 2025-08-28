'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/components/ui/card';
import { useAppContext } from '@/contexts/AppContext';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useAppContext();
  const isWishlisted = isInWishlist(product.id);

  return (
    <Card className="group overflow-hidden rounded-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Link href={`/products/${product.id}`}>
          <div className="aspect-square overflow-hidden relative">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              data-ai-hint="product image"
            />
          </div>
        </Link>
      </CardHeader>
      <CardContent className="p-4">
        <Link href={`/products/${product.id}`} className="space-y-1">
          <p className="text-sm text-muted-foreground">{product.category}</p>
          <h3 className="font-semibold text-base truncate font-headline">{product.name}</h3>
        </Link>
      </CardContent>
      <CardFooter className="flex justify-between items-center p-4 pt-0">
        <p className="font-bold text-lg">${product.price.toFixed(2)}</p>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleWishlist(product)}
            aria-label="Add to wishlist"
          >
            <Heart className={cn("h-5 w-5", isWishlisted ? 'fill-primary text-primary' : 'text-foreground')} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => addToCart(product, 1)}
            aria-label="Add to cart"
          >
            <ShoppingBag className="h-5 w-5" />
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
