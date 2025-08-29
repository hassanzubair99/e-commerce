'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import type { Product, CartItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string | number) => void;
  updateCartQuantity: (productId: string | number, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  isInCart: (productId: string | number) => boolean;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: string | number) => boolean;
  cartCount: number;
  wishlistCount: number;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('ecomquick_cart');
      const savedWishlist = localStorage.getItem('ecomquick_wishlist');
      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist));
      }
    } catch (error) {
        console.error("Failed to parse from localStorage", error);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('ecomquick_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('ecomquick_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
    toast({
      title: 'Added to cart',
      description: `${product.title} has been added to your cart.`,
    });
  };

  const removeFromCart = (productId: string | number) => {
    const itemToRemove = cart.find(item => item.id.toString() === productId.toString());
    setCart((prevCart) =>
      prevCart.filter((item) => item.id.toString() !== productId.toString())
    );

    if (itemToRemove) {
      toast({
        title: 'Removed from cart',
        description: `"${itemToRemove.title}" has been removed.`,
        variant: 'destructive',
      });
    }
  };

  const updateCartQuantity = (productId: string | number, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id.toString() === productId.toString() ? { ...item, quantity } : item
      ).filter(item => item.quantity > 0)
    );
  };
  
  const clearCart = () => {
    setCart([]);
  };
  
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const isInCart = (productId: string | number) => {
    return cart.some((item) => item.id.toString() === productId.toString());
  };

  const toggleWishlist = (product: Product) => {
    const isInWishlist = wishlist.some((item) => item.id === product.id);
    if (isInWishlist) {
      setWishlist((prev) => prev.filter((item) => item.id !== product.id));
      toast({
        title: 'Removed from wishlist',
        description: `${product.title} has been removed from your wishlist.`,
      });
    } else {
      setWishlist((prev) => [...prev, product]);
      toast({
        title: 'Added to wishlist',
        description: `${product.title} has been added to your wishlist.`,
      });
    }
  };

  const isInWishlist = (productId: string | number) => {
    return wishlist.some((item) => item.id.toString() === productId.toString());
  };

  const cartCount = cart.reduce((count, item) => count + item.quantity, 0);
  const wishlistCount = wishlist.length;

  const value = {
    cart,
    wishlist,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    getCartTotal,
    isInCart,
    toggleWishlist,
    isInWishlist,
    cartCount,
    wishlistCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
