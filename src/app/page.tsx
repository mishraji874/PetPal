import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/products";
import { PawPrint, Search } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  const featuredProducts = products.slice(0, 8);

  return (
    <div className="flex flex-col">
      <section className="relative w-full bg-card py-20 md:py-32 lg:py-40">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="mx-auto max-w-3xl">
            <PawPrint className="mx-auto h-16 w-16 text-primary mb-4" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold tracking-tight text-card-foreground">
              Everything Your Pet Deserves
            </h1>
            <p className="mt-4 text-lg md:text-xl text-muted-foreground">
              Find the best food, toys, and accessories for your furry friends.
            </p>
            <div className="mt-8 flex justify-center">
              <Button size="lg">Shop All Products</Button>
            </div>
          </div>
        </div>
        <Image
          src="https://placehold.co/1920x800"
          alt="Happy pets"
          data-ai-hint="happy dog cat"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 -z-10 h-full w-full bg-gradient-to-t from-background via-background/80 to-transparent" />
      </section>

      <section className="w-full py-12 md:py-16 lg:py-20">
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
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-16 lg:py-20 bg-card">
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
                <Button>Learn More</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
