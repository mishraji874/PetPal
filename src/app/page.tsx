import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { PawPrint, Search, Star, Gamepad2, SprayCan, HeartPulse } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
    avatar: 'https://placehold.co/100x100',
    rating: 5,
    review: 'PetPal has been a game-changer for me and my furry friend, Max. The quality of their products is top-notch, and their customer service is always helpful. Highly recommended!',
  },
  {
    name: 'Aisha Khan',
    avatar: 'https://placehold.co/100x100',
    rating: 5,
    review: 'I love the wide variety of products available. I can find everything I need for my cat, from food to toys, all in one place. The delivery is always super fast too!',
  },
  {
    name: 'Siddharth Verma',
    avatar: 'https://placehold.co/100x100',
    rating: 4,
    review: 'A great online store for pet supplies. The website is easy to navigate, and the prices are competitive. My dog loves the treats I bought from here.',
  },
    {
    name: 'Priya Sharma',
    avatar: 'https://placehold.co/100x100',
    rating: 5,
    review: 'The organic pet shampoo I bought is amazing! It leaves my lab\'s coat so soft and shiny. Plus, it smells wonderful. Will definitely be a repeat customer.',
  },
  {
    name: 'Amit Patel',
    avatar: 'https://placehold.co/100x100',
    rating: 4,
    review: 'Good selection of products and fast delivery to Ahmedabad. The interactive feeder has been great for my beagle. The checkout process was smooth.',
  },
  {
    name: 'Neha Gupta',
    avatar: 'https://placehold.co/100x100',
    rating: 5,
    review: 'I\'m so impressed with the quality of the chew toys. My German Shepherd is a heavy chewer and these toys are actually holding up! Thank you, PetPal India!',
  },
];


export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-card pt-12 md:pt-20 lg:pt-24">
        <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-8 items-center">
          <div className="text-center lg:text-left max-w-2xl mx-auto">
            <PawPrint className="h-16 w-16 text-primary mb-4 mx-auto lg:mx-0" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tight text-card-foreground">
              Everything Your Pet Deserves
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground">
              Find the best food, toys, and accessories for your furry friends, delivered right to your doorstep.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-4">
              <Button size="lg" asChild><Link href="/category/deals">Shop All Products</Link></Button>
              <Button size="lg" variant="outline" asChild><Link href="/about">Learn More</Link></Button>
            </div>
          </div>
          <Carousel
            opts={{ loop: true, }}
            className="w-full max-w-md lg:max-w-lg mx-auto"
          >
            <CarouselContent>
              <CarouselItem>
                <Image
                  src="https://placehold.co/600x450"
                  alt="Happy pets"
                  data-ai-hint="happy dog cat"
                  width={600}
                  height={450}
                  className="rounded-lg shadow-2xl"
                />
              </CarouselItem>
              <CarouselItem>
                <Image
                  src="https://placehold.co/600x450"
                  alt="Pet products"
                  data-ai-hint="pet products"
                  width={600}
                  height={450}
                  className="rounded-lg shadow-2xl"
                />
              </CarouselItem>
              <CarouselItem>
                 <Image
                  src="https://placehold.co/600x450"
                  alt="Dog playing with toy"
                  data-ai-hint="dog toy"
                  width={600}
                  height={450}
                  className="rounded-lg shadow-2xl"
                />
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
        </div>
         <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </section>

      <section className="w-full py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight font-headline text-center mb-8">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category) => (
              <Link href={category.href} key={category.name} className="group">
                <Card className="flex flex-col items-center justify-center p-6 text-center h-full transition-all duration-300 hover:bg-primary/10 hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-4 text-primary">{category.icon}</div>
                  <h3 className="text-xl font-semibold font-headline">{category.name}</h3>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 lg:py-20 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row mb-8">
            <h2 className="text-3xl font-bold tracking-tight font-headline">Featured Products</h2>
            <div className="flex w-full max-w-md items-center gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input placeholder="Search products..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="featured">Featured</SelectItem>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid gap-10 md:grid-cols-2 items-center">
            <div>
                <Image 
                    src="https://placehold.co/600x600"
                    alt="Pet grooming"
                    data-ai-hint="pet grooming"
                    width={600}
                    height={600}
                    className="rounded-lg shadow-lg"
                />
            </div>
            <div className="space-y-4">
                <Badge variant="secondary">Why Choose Us?</Badge>
                <h3 className="text-3xl font-bold tracking-tight font-headline">Quality Care for Quality Life</h3>
                <p className="text-muted-foreground">
                    At PetPal India, we're pet lovers just like you. We handpick every item in our store to ensure it meets the highest standards of quality and safety. From nutritious meals to engaging toys, we provide everything you need to keep your pet happy, healthy, and thriving.
                </p>
                <Button asChild><Link href="/about">Learn More</Link></Button>
            </div>
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-16 lg:py-20 bg-card">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold tracking-tight font-headline text-center mb-12">What Our Customers Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <Card key={index} className="p-6">
                <CardHeader className="p-0 flex flex-row items-center gap-4 mb-4">
                  <Avatar>
                    <AvatarImage src={review.avatar} alt={review.name} />
                    <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{review.name}</p>
                    <div className="flex items-center gap-0.5">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-amber-400 fill-amber-400" />
                      ))}
                      {[...Array(5-review.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-muted-foreground/50" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <p className="text-muted-foreground">"{review.review}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
