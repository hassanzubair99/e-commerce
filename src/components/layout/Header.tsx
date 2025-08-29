'use client';

import Link from 'next/link';
import { Heart, Search, ShoppingBag, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/Logo';
import { useAppContext } from '@/contexts/AppContext';
import { Badge } from '@/components/ui/badge';
import { Input } from '../ui/input';
import { ThemeSwitcher } from '../ThemeSwitcher';
import BubbleMenu from '../BubbleMenu';
import { useIsMobile } from '@/hooks/use-mobile';
import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'All Products', href: '/products' },
  { label: 'Clothes', href: '/products?category=Clothes' },
  { label: 'Electronics', href: '/products?category=Electronics' },
  { label: 'Shoes', href: '/products?category=Shoes' },
  { label: 'Other', href: '/products?category=Miscellaneous' },
];

const bubbleNavLinks = [
  {
    label: 'home',
    href: '/',
    ariaLabel: 'Home',
    rotation: -8,
    hoverStyles: { bgColor: '#3b82f6', textColor: '#ffffff' },
  },
  {
    label: 'products',
    href: '/products',
    ariaLabel: 'Products',
    rotation: 8,
    hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' },
  },
  {
    label: 'cart',
    href: '/cart',
    ariaLabel: 'Cart',
    rotation: -8,
    hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' },
  },
  {
    label: 'wishlist',
    href: '/wishlist',
    ariaLabel: 'Wishlist',
    rotation: 8,
    hoverStyles: { bgColor: '#ef4444', textColor: '#ffffff' },
  },
  {
    label: 'account',
    href: '/account',
    ariaLabel: 'Account',
    rotation: -8,
    hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' },
  },
];


export default function Header() {
  const { cartCount, wishlistCount } = useAppContext();
  const isMobile = useIsMobile();
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  useEffect(() => {
    setShowMobileMenu(isMobile);
  }, [isMobile]);

  return (
    <>
      {showMobileMenu ? (
        <BubbleMenu
          logo={<Logo />}
          items={bubbleNavLinks}
          useFixedPosition={true}
        />
      ) : (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container flex h-16 items-center">
            <div className="mr-6 flex">
              <Logo />
            </div>

            <nav className="hidden md:flex md:items-center md:gap-6 text-sm font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-foreground/70 transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-1 items-center justify-end gap-2">
              <div className="hidden sm:flex items-center gap-2 border rounded-md px-2 w-64">
                <Search className="h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="border-0 focus-visible:ring-0 shadow-none h-8 flex-1"
                />
              </div>
              <ThemeSwitcher />
              <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/wishlist">
                  <Heart className="h-5 w-5" />
                  {wishlistCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0"
                    >
                      {wishlistCount}
                    </Badge>
                  )}
                  <span className="sr-only">Wishlist</span>
                </Link>
              </Button>

              <Button variant="ghost" size="icon" className="relative" asChild>
                <Link href="/cart">
                  <ShoppingBag className="h-5 w-5" />
                  {cartCount > 0 && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0"
                    >
                      {cartCount}
                    </Badge>
                  )}
                  <span className="sr-only">Cart</span>
                </Link>
              </Button>

              <Button variant="ghost" size="icon" asChild>
                <Link href="/account">
                  <User className="h-5 w-5" />
                  <span className="sr-only">Account</span>
                </Link>
              </Button>
            </div>
          </div>
        </header>
      )}
    </>
  );
}
