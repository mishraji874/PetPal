import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { PawPrint, Star, Gamepad2, SprayCan, HeartPulse, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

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
        avatar: 'https://placehold.co/100x100',
        rating: 5,
        review: 'PetPal has been a game-changer. The quality is top-notch, and their customer service is always helpful. Highly recommended!',
      },
      {
        name: 'Aisha Khan',
        location: 'Delhi',
        avatar: 'https://placehold.co/100x100',
        rating: 5,
        review: 'I love the wide variety of products available. I can find everything I need for my cat, all in one place. The delivery is always super fast too!',
      },
      {
        name: 'Priya Sharma',
        location: 'Bangalore',
        avatar: 'https://placehold.co/100x100',
        rating: 5,
        review: 'The organic pet shampoo I bought is amazing! It leaves my lab\'s coat so soft and shiny. A must-buy for all pet parents.',
      },
      {
        name: 'Siddharth Verma',
        location: 'Kolkata',
        avatar: 'https://placehold.co/100x100',
        rating: 4,
        review: 'A great online store for pet supplies. The website is easy to navigate, and the prices are competitive. My dog loves the treats I bought from here.',
      },
      {
        name: 'Amit Patel',
        location: 'Ahmedabad',
        avatar: 'https://placehold.co/100x100',
        rating: 4,
        review: 'Good selection of products and fast delivery. The interactive feeder has been great for my beagle. The checkout process was smooth.',
      },
      {
        name: 'Neha Gupta',
        location: 'Pune',
        avatar: 'https://placehold.co/100x100',
        rating: 5,
        review: 'I\'m so impressed with the quality of the chew toys. My German Shepherd is a heavy chewer and these toys are actually holding up! Thank you, PetPal!',
      },
];


export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-background">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tighter text-foreground leading-tight">
              Premium Care for Your Best Friend
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0">
              Discover a curated selection of high-quality food, toys, and essentials. Everything your pet deserves, delivered with love.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <Button size="lg" asChild><Link href="/category/deals">Explore Products</Link></Button>
              <Button size="lg" variant="outline" asChild><Link href="/about">About Us</Link></Button>
            </div>
          </div>
          <div className="w-full max-w-md lg:max-w-lg mx-auto">
             <Image
                src="https://placehold.co/600x600"
                alt="Happy dog"
                data-ai-hint="happy dog"
                width={600}
                height={600}
                className="rounded-full shadow-2xl aspect-square object-cover"
              />
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24 bg-secondary/50 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">Shop by Category</h2>
            <p className="mt-4 text-muted-foreground text-lg">
                Find exactly what you're looking for, from daily nutrition to playful toys.
            </p>
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category) => (
              <Link href={category.href} key={category.name} className="group">
                <Card className="bg-background rounded-lg p-6 text-center h-full transition-all duration-300 hover:scale-105 hover:shadow-xl flex flex-col items-center justify-center aspect-square border-2 hover:border-primary">
                  <div className="mb-4 text-primary bg-primary/10 p-4 rounded-full">{category.icon}</div>
                  <h3 className="text-lg font-semibold font-headline">{category.name}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">Featured Products</h2>
            <p className="mt-4 text-muted-foreground text-lg">
                Our most popular items, loved by pets and their parents across India.
            </p>
          </div>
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

      <section className="w-full py-16 md:py-24 bg-secondary/50 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-12 md:grid-cols-2 items-center">
            <div className="space-y-4 text-center md:text-left">
                <h3 className="text-3xl font-headline font-bold tracking-tight sm:text-4xl">Quality Care for a Quality Life</h3>
                <p className="text-muted-foreground text-lg">
                    At PetPal India, we're pet lovers just like you. We handpick every item to ensure it meets the highest standards of quality and safety. From nutritious meals to engaging toys, we provide everything you need to keep your pet happy, healthy, and thriving.
                </p>
                <div className="flex gap-4 justify-center md:justify-start">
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
                    src="https://placehold.co/600x450"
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
      
      <section className="w-full py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-headline font-bold tracking-tight text-center sm:text-4xl mb-12">Happy Pets, Happy Parents</h2>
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
                    <Card className="p-6 h-full flex flex-col justify-between bg-card">
                       <div>
                         <div className="flex items-center gap-0.5 mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="h-5 w-5 text-amber-400 fill-amber-400" />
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
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
      </section>
    </div>
  );
}
