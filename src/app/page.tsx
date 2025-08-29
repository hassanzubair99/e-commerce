import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { ArrowRight, Gift, ShieldCheck, Truck } from 'lucide-react';
import { getProducts } from '@/services/product-service';
import { Suspense } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { personalizeHomepage } from '@/ai/flows/personalize-homepage';
import type { Product } from '@/lib/types';
import dynamic from 'next/dynamic';

// A placeholder for user browsing history.
// In a real app, this would come from the user's session or profile.
const FAKE_BROWSING_HISTORY = [
  'Classic Leather Jacket',
  'Wireless Noise-Cancelling Headphones',
  'Smartwatch with Heart Rate Monitor',
];

const DynamicProductCard = dynamic(() => import('@/components/ProductCard'), {
  loading: () => <Skeleton className="w-full h-[350px]" />,
});

async function PersonalizedProducts() {
  let recommendedProducts: Product[] = [];
  try {
    const allProducts = await getProducts();
    const allProductIds = allProducts.map(p => p.id.toString());

    const { recommendedProductIds } = await personalizeHomepage({
      browsingHistory: FAKE_BROWSING_HISTORY,
      allProductIds: allProductIds,
    });

    if (recommendedProductIds.length > 0) {
      recommendedProducts = allProducts.filter(p => recommendedProductIds.includes(p.id.toString()));
    } else {
      // Fallback if AI returns no recommendations
      recommendedProducts = allProducts.slice(4, 8);
    }
  } catch (error) {
    console.error('Failed to load personalized products:', error);
    // Fallback to a default set of popular products if AI fails
    const allProducts = await getProducts();
    recommendedProducts = allProducts.slice(4, 8);
  }

  // Ensure we always have 4 products to show
  if (recommendedProducts.length === 0) {
    const allProducts = await getProducts();
    recommendedProducts = allProducts.slice(4, 8);
  }


  return (
    <>
      {recommendedProducts.map((product) => (
        <DynamicProductCard key={product.id} product={product} />
      ))}
    </>
  )
}


export default async function Home() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col">
      <section className="relative w-full h-[60vh] md:h-[80vh] bg-background">
        <Image
          src="https://picsum.photos/1800/1000"
          alt="Hero image of a stylish product collection"
          fill
          className="object-cover object-center"
          priority
          data-ai-hint="fashion background"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline leading-tight">
            Effortless Style, Delivered.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl font-body">
            Discover curated collections and find your new favorite things.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/products">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-card">
        <div className="container">
          <h2 className="mb-8 text-3xl font-bold tracking-tight font-headline text-center">
            Featured Products
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24">
        <div className="container">
           <h2 className="mb-8 text-3xl font-bold tracking-tight font-headline text-center">
            Recommended For You
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
             <Suspense fallback={
                <>
                  <Skeleton className="w-full h-[350px]" />
                  <Skeleton className="w-full h-[350px]" />
                  <Skeleton className="w-full h-[350px]" />
                  <Skeleton className="w-full h-[350px]" />
                </>
              }>
              <PersonalizedProducts />
            </Suspense>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-24 bg-secondary">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Truck className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-headline font-semibold">
                Free Shipping
              </h3>
              <p className="text-muted-foreground mt-2">
                On all orders over $50. Fast and reliable delivery to your
                door.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-headline font-semibold">
                Secure Payments
              </h3>
              <p className="text-muted-foreground mt-2">
                Your transactions are safe with our top-tier security measures.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <Gift className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-headline font-semibold">
                Exclusive Offers
              </h3>
              <p className="text-muted-foreground mt-2">
                Join our mailing list to receive special discounts and rewards.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
