import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Logo from '../Logo';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="text-sm">
              The quickest way to shop for the latest trends in fashion and tech.
            </p>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/products?category=Apparel" className="hover:text-primary">Apparel</Link></li>
              <li><Link href="/products?category=Accessories" className="hover:text-primary">Accessories</Link></li>
              <li><Link href="/products?category=Tech" className="hover:text-primary">Tech</Link></li>
              <li><Link href="/products?category=Home+Goods" className="hover:text-primary">Home Goods</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">About</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-primary">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary">Careers</Link></li>
              <li><Link href="#" className="hover:text-primary">Contact Us</Link></li>
              <li><Link href="#" className="hover:text-primary">FAQs</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Stay Connected</h3>
            <p className="text-sm mb-2">Subscribe to our newsletter for the latest updates and offers.</p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Your email" className="bg-background" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm">
          <p>&copy; {new Date().getFullYear()} eComQuick. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
