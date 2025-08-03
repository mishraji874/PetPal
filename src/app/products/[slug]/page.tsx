
'use client';
import { notFound } from 'next/navigation';
import { products, type Product } from '@/lib/products';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/cart-provider';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { useParams } from 'next/navigation';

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

// This is now a Server Component that receives params from the URL
export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const { addToCart } = useCart();
  const { toast } = useToast();
  
  // Decode the slug to handle URL-encoded characters
  const decodedSlug = decodeURIComponent(slug);
  const product = products.find((p) => p.slug.toLowerCase() === decodedSlug.toLowerCase());

  if (!product) {
    notFound();
  }

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    })
  };

  return (
    <div className="container mx-auto px-4 md:px-6 py-12">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square rounded-lg overflow-hidden shadow-lg">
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
          <h1 className="text-3xl md:text-4xl font-bold font-headline">{product.name}</h1>
          
          <div className="flex items-center gap-4 my-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`h-5 w-5 ${i < Math.round(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground'}`} />
              ))}
            </div>
            <span className="text-muted-foreground">{product.rating} ({product.reviews} reviews)</span>
          </div>

          <p className="text-muted-foreground text-lg mb-6">{product.description}</p>
          
          <div className="flex items-center justify-between mb-8">
            <span className="text-4xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
            <Button size="lg" onClick={handleAddToCart}>
              <ShoppingCart className="mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
      
      <div className="mt-16">
        <h2 className="text-2xl font-bold font-headline mb-6">Customer Reviews</h2>
        <div className="space-y-6">
          {mockReviews.map((review, index) => (
            <div key={index} className="border-b pb-6">
              <div className="flex items-center mb-2">
                <div className="flex items-center gap-1">
                   {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-foreground'}`} />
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
    </div>
  );
}
