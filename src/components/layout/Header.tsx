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

const navLinks = [
  {
    label: 'All Products',
    href: '/products',
    ariaLabel: 'All Products',
    rotation: -8,
    hoverStyles: { bgColor: '#3b82f6', textColor: '#ffffff' },
  },
  {
    label: 'Clothes',
    href: '/products?category=Clothes',
    ariaLabel: 'Clothes',
    rotation: 8,
    hoverStyles: { bgColor: '#10b981', textColor: '#ffffff' },
  },
  {
    label: 'Electronics',
    href: '/products?category=Electronics',
    ariaLabel: 'Electronics',
    rotation: 8,
    hoverStyles: { bgColor: '#f59e0b', textColor: '#ffffff' },
  },
  {
    label: 'Shoes',
    href: '/products?category=Shoes',
    ariaLabel: 'Shoes',
    rotation: 8,
    hoverStyles: { bgColor: '#ef4444', textColor: '#ffffff' },
  },
  {
    label: 'Other',
    href: '/products?category=Miscellaneous',
    ariaLabel: 'Other',
    rotation: -8,
    hoverStyles: { bgColor: '#8b5cf6', textColor: '#ffffff' },
  },
];

export default function Header() {
  const { cartCount, wishlistCount } = useAppContext();
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        {isMobile && (
          <div className="md:hidden w-full">
            <BubbleMenu
              logo={<Logo />}
              items={navLinks}
              menuAriaLabel="Toggle navigation"
              useFixedPosition={true}
            />
          </div>
        )}

        {!isMobile && (
          <>
            <div className="mr-4 hidden md:flex">
              <Logo />
            </div>
            <div className="flex flex-1 items-center justify-between md:justify-center">
              <nav className="hidden md:flex md:items-center md:gap-6 text-sm">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="font-medium text-foreground/70 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>
          </>
        )}

        <div className="flex items-center justify-end gap-1 md:gap-2 ml-auto">
          <div className="hidden md:flex items-center gap-2 border rounded-md px-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search..."
              className="border-0 focus-visible:ring-0 shadow-none h-8"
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

          <div className="hidden md:flex">
            <Button variant="ghost" size="icon" asChild>
              <Link href="/account">
                <User className="h-5 w-5" />
                <span className="sr-only">Account</span>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
