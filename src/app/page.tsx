
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { PawPrint, Star, Gamepad2, SprayCan, HeartPulse, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { Product } from "@/lib/products";
import { products as staticProducts } from "@/lib/products";
import { supabase } from "@/lib/supabase-client";

const categories = [
  { name: 'Food', href: '/category/food', icon: <PawPrint className="h-8 w-8" /> },
  { name: 'Toys', href: '/category/toys', icon: <Gamepad2 className="h-8 w-8" /> },
  { name: 'Grooming', href: '/category/grooming', icon: <SprayCan className="h-8 w-8" /> },
  { name: 'Health', href: '/category/health', icon: <HeartPulse className="h-8 w-8" /> },
];

const reviews = [
    {
        name: 'Rohan Mehta',
        location: 'Mumbai',
        avatar: 'https://placehold.co/100x100.png',
        rating: 5,
        review: 'PetPal has been a game-changer. The quality is top-notch, and their customer service is always helpful. Highly recommended!',
      },
      {
        name: 'Aisha Khan',
        location: 'Delhi',
        avatar: 'https://placehold.co/100x100.png',
        rating: 5,
        review: 'I love the wide variety of products available. I can find everything I need for my cat, all in one place. The delivery is always super fast too!',
      },
      {
        name: 'Priya Sharma',
        location: 'Bangalore',
        avatar: 'https://placehold.co/100x100.png',
        rating: 5,
        review: 'The organic pet shampoo I bought is amazing! It leaves my lab\'s coat so soft and shiny. A must-buy for all pet parents.',
      },
      {
        name: 'Siddharth Verma',
        location: 'Kolkata',
        avatar: 'https://placehold.co/100x100.png',
        rating: 4,
        review: 'A great online store for pet supplies. The website is easy to navigate, and the prices are competitive. My dog loves the treats I bought from here.',
      },
];

async function getProducts(limit: number = 0): Promise<Product[]> {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
        console.log('Supabase URL not found, using static products.');
        return staticProducts.slice(0, limit > 0 ? limit : staticProducts.length);
    }
    try {
        let query = supabase.from('products').select('*');
        if (limit > 0) {
            query = query.limit(limit);
        }
        const { data, error } = await query;
        if (error) throw error;
        return data as Product[];
    } catch (error) {
        console.error("Failed to fetch products from Supabase, falling back to static data.", error);
        return staticProducts.slice(0, limit > 0 ? limit : staticProducts.length);
    }
}

export default async function Home() {
  const featuredProducts = await getProducts(4);
  
  return (
    <div className="flex flex-col">
       <section className="w-full bg-secondary">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-8 py-16 md:py-24">
            <div className="flex flex-col items-start text-left">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-primary-foreground leading-tight">
                    Everything Your Pet Deserves
                </h1>
                <p className="mt-4 text-lg md:text-xl max-w-2xl text-secondary-foreground">
                    From premium nutrition to the most playful toys, discover everything your best friend needs for a happy, healthy life.
                </p>
                <div className="mt-8">
                    <Button size="lg" asChild>
                        <Link href="/category/deals">Shop All Products</Link>
                    </Button>
                </div>
            </div>
            <div className="relative w-full h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
                <Image
                    src="https://placehold.co/1000x800.png"
                    alt="Happy pets"
                    data-ai-hint="happy pets"
                    fill
                    className="object-cover"
                />
            </div>
        </div>
    </section>

      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Shop by Category</h2>
            <p className="mt-4 text-muted-foreground text-lg">
                Find exactly what you're looking for, from daily nutrition to playful toys.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category) => (
              <Link href={category.href} key={category.name} className="group">
                <Card className="bg-card rounded-lg p-6 text-center h-full transition-all duration-300 hover:scale-105 hover:shadow-xl flex flex-col items-center justify-center aspect-square">
                  <div className="mb-4 text-primary">{category.icon}</div>
                  <h3 className="text-lg font-semibold">{category.name}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl">Featured Products</h2>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
           <div className="mt-12 text-center">
                <Button asChild variant="outline">
                    <Link href="/category/deals">View All Products</Link>
                </Button>
            </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-4">
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">Quality Care for a Quality Life</h3>
                <p className="text-muted-foreground text-lg">
                    At PetPal India, we're pet lovers just like you. We handpick every item to ensure it meets the highest standards of quality and safety. From nutritious meals to engaging toys, we provide everything you need to keep your pet happy, healthy, and thriving.
                </p>
                <div className="flex gap-4 pt-2">
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <span>Top-rated Products</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-primary" />
                        <span>Fast Nationwide Shipping</span>
                    </div>
                </div>
                <Button asChild className="mt-4"><Link href="/about">Learn More About Us</Link></Button>
            </div>
             <div>
                <Image 
                    src="https://placehold.co/600x450.png"
                    alt="Pet grooming"
                    data-ai-hint="pet grooming"
                    width={600}
                    height={450}
                    className="rounded-lg shadow-lg"
                />
            </div>
          </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24 bg-secondary/20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-center sm:text-4xl mb-12">Happy Pets, Happy Parents</h2>
           <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full max-w-6xl mx-auto"
          >
            <CarouselContent>
              {reviews.map((review, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="p-6 h-full flex flex-col justify-between">
                       <div>
                         <div className="flex items-center gap-0.5 mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 text-yellow-400" />
                            ))}
                            {[...Array(5 - review.rating)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 text-muted-foreground/30" />
                            ))}
                         </div>
                         <p className="text-foreground/90 text-base">"{review.review}"</p>
                       </div>
                       <div className="flex items-center gap-4 mt-6">
                            <Avatar>
                                <AvatarImage src={review.avatar} alt={review.name} />
                                <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="font-semibold">{review.name}</p>
                                <p className="text-sm text-muted-foreground">{review.location}</p>
                            </div>
                       </div>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
