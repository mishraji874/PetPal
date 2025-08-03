'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { Product } from '@/lib/products';
import { ShoppingCart, Star } from 'lucide-react';
import { useCart } from '@/context/cart-provider';
import { useToast } from "@/hooks/use-toast"

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  };

  const productURL = `/products/${product.categorySlug}/${product.slug}`;

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 group border-2 border-transparent hover:border-primary hover:shadow-xl bg-card">
      <CardHeader className="p-0 relative">
        <Link href={productURL} aria-label={product.name}>
          <div className="aspect-[4/3] w-full relative overflow-hidden rounded-t-lg">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={product.data_ai_hint}
            />
          </div>
        </Link>
        <Badge variant="secondary" className="absolute top-3 left-3">{product.category}</Badge>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <h3 className="text-base font-bold leading-tight mb-2 flex-grow">
            <Link href={productURL} className="hover:text-primary transition-colors">
             {product.name}
            </Link>
        </h3>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
          <div className="flex items-center gap-0.5">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{product.rating}</span>
          </div>
          <span>({product.reviews} reviews)</span>
        </div>
      </CardContent>
      <CardFooter className="p-4 flex items-center justify-between">
        <p className="text-xl font-bold text-primary">₹{product.price.toLocaleString()}</p>
        <Button size="sm" onClick={handleAddToCart} aria-label="Add to cart">
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add
        </Button>
      </CardFooter>
    </Card>
  );
}
