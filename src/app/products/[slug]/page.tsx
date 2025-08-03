'use client';
import { notFound } from 'next/navigation';
import { products, type Product } from '@/lib/products';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart, Plus, Minus, ChevronRight } from 'lucide-react';
import { useCart } from '@/context/cart-provider';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import Link from 'next/link';
import { ProductCard } from '@/components/product-card';

const mockReviews = [
  {
    author: 'Anjali S.',
    rating: 5,
    comment: 'Absolutely fantastic product! My golden retriever, Leo, can\'t get enough of it. Highly recommend.',
    date: '2 weeks ago',
  },
  {
    author: 'Vikram R.',
    rating: 4,
    comment: 'Good quality and value for money. My cat seems to like it. Delivery was quick too.',
    date: '1 month ago',
  },
  {
    author: 'Priya K.',
    rating: 5,
    comment: 'A lifesaver for my anxious pup during thunderstorms. These calming chews work wonders!',
    date: '3 days ago',
  },
];

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);
  
  const decodedSlug = decodeURIComponent(slug);
  const product = products.find((p) => p.slug.toLowerCase() === decodedSlug.toLowerCase());

  if (!product) {
    notFound();
  }
  
  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: "Added to cart",
      description: `${quantity} x ${product.name} has been added.`,
    })
    setQuantity(1);
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <div className="flex items-center text-sm text-muted-foreground mb-4">
            <Link href="/" className="hover:text-primary">Home</Link>
            <ChevronRight className="h-4 w-4 mx-1" />
            <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-primary">{product.category}</Link>
            <ChevronRight className="h-4 w-4 mx-1" />
            <span className="text-foreground">{product.name}</span>
        </div>
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg bg-card">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            data-ai-hint={product.data_ai_hint}
          />
           <Badge variant="secondary" className="absolute top-4 left-4">{product.category}</Badge>
        </div>
        
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl font-bold">{product.name}</h1>
          
          <div className="flex items-center gap-4 my-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'}`} />
              ))}
            </div>
            <span className="text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="text-muted-foreground text-base mb-6">{product.description}</p>
          
          <div className="text-4xl font-bold text-primary mb-6">₹{product.price.toLocaleString()}</div>
          
           <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => setQuantity(q => Math.max(1, q - 1))}>
                        <Minus className="h-4 w-4"/>
                    </Button>
                    <span className="text-xl font-bold w-12 text-center">{quantity}</span>
                    <Button variant="outline" size="icon" className="h-10 w-10" onClick={() => setQuantity(q => q + 1)}>
                        <Plus className="h-4 w-4"/>
                    </Button>
                </div>
                <Button size="lg" onClick={handleAddToCart} className="flex-1">
                    <ShoppingCart className="mr-2" />
                    Add to Cart
                </Button>
            </div>
        </div>
      </div>
      
      <div className="mt-16 md:mt-24">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        <div className="space-y-8">
          {mockReviews.map((review, index) => (
            <div key={index} className="border-b pb-6">
              <div className="flex items-center mb-2">
                <div className="flex items-center gap-1">
                   {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground/30'}`} />
                  ))}
                </div>
                <p className="ml-4 font-semibold">{review.author}</p>
                <p className="ml-auto text-sm text-muted-foreground">{review.date}</p>
              </div>
              <p className="text-muted-foreground">{review.comment}</p>
            </div>
          ))}
        </div>
      </div>

       <div className="mt-16 md:mt-24">
        <h2 className="text-2xl font-bold mb-6">You Might Also Like</h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
      </div>
    </div>
  );
}
