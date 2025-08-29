import { getProduct, getProducts } from '@/services/product-service';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { ProductActions } from '@/components/ProductActions';
import ProductCard from '@/components/ProductCard';
import { Metadata, ResolvingMetadata } from 'next';
import { Product } from '@/lib/types';

type Props = {
  params: { id: string };
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const product = await getProduct(params.id);
 
  if (!product) {
    return {
      title: 'Product Not Found',
    }
  }
 
  return {
    title: product.title,
    description: product.description,
  }
}

function getCategoryName(product: Product): string {
    if (typeof product.category === 'string') {
        return product.category;
    }
    return product.category.name;
}

export default async function ProductDetailPage({ params }: Props) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }
  
  const allProducts = await getProducts();
  const productCategoryName = getCategoryName(product);
  const relatedProducts = allProducts
    .filter((p) => getCategoryName(p) === productCategoryName && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container py-8 md:py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-16">
        <div>
          <Carousel className="w-full">
            <CarouselContent>
              {product.images && product.images.length > 0 ? (
                product.images.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="aspect-square relative bg-secondary rounded-lg">
                      <Image
                        src={img}
                        alt={`${product.title} image ${index + 1}`}
                        fill
                        className="object-cover rounded-lg"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        data-ai-hint="product detail image"
                      />
                    </div>
                  </CarouselItem>
                ))
              ) : (
                <CarouselItem>
                  <div className="aspect-square relative bg-secondary rounded-lg flex items-center justify-center">
                    <span className="text-muted-foreground">No Image</span>
                  </div>
                </CarouselItem>
              )}
            </CarouselContent>
            {product.images && product.images.length > 1 && (
              <>
                <CarouselPrevious className="left-2" />
                <CarouselNext className="right-2" />
              </>
            )}
          </Carousel>
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-sm text-muted-foreground font-medium">{getCategoryName(product)}</p>
            <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.title}</h1>
          </div>
          <p className="text-3xl font-bold">${product.price.toFixed(2)}</p>
          
          <ProductActions product={product} />

          <Accordion type="single" collapsible defaultValue="description" className="w-full mt-4">
            <AccordionItem value="description">
              <AccordionTrigger>Description</AccordionTrigger>
              <AccordionContent className="text-base">
                {product.description}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="shipping">
              <AccordionTrigger>Shipping & Returns</AccordionTrigger>
              <AccordionContent>
                Free shipping on orders over $50. We offer a 30-day return policy for all items in their original condition.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
      {relatedProducts.length > 0 && (
        <div className="mt-16 md:mt-24">
          <h2 className="text-2xl font-bold font-headline mb-8 text-center">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export async function generateStaticParams() {
  const products = await getProducts();
 
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}
