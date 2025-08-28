'use client';

import { useState } from 'react';
import { Heart, Minus, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { Product } from '@/lib/types';
import { cn } from '@/lib/utils';

export function ProductActions({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart, toggleWishlist, isInWishlist } = useAppContext();
  const isWishlisted = isInWishlist(product.id);
  const stock = product.stock || 100;

  const handleQuantityChange = (amount: number) => {
    setQuantity((prev) => Math.max(1, Math.min(stock, prev + amount)));
  };

  return (
    <>
      <div className="flex items-center gap-4">
        <p className="font-semibold">Quantity:</p>
        <div className="flex items-center border rounded-md">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleQuantityChange(-1)}
            disabled={quantity <= 1}
            className="h-10 w-10"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="w-8 text-center font-bold">{quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => handleQuantityChange(1)}
            disabled={quantity >= stock}
            className="h-10 w-10"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
         <p className="text-sm text-muted-foreground">{stock} in stock</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-6">
        <Button size="lg" className="flex-1" onClick={() => addToCart(product, quantity)}>
          Add to Cart
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="flex-1"
          onClick={() => toggleWishlist(product)}
        >
          <Heart className={cn("mr-2 h-5 w-5", isWishlisted && 'fill-primary text-primary')} />
          {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        </Button>
      </div>
    </>
  );
}
