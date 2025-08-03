import { PawPrint, Users, Heart, Target, Eye } from 'lucide-react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Hero Section */}
        <section className="text-center max-w-3xl mx-auto">
          <div className="inline-block bg-primary/10 text-primary p-4 rounded-full">
            <PawPrint className="mx-auto h-12 w-12" />
          </div>
          <h1 className="mt-6 text-4xl md:text-5xl font-bold font-headline tracking-tight">Our Story</h1>
          <p className="mt-4 text-lg text-muted-foreground">
            From a small passion project to a leading online destination for pet lovers across India, our journey has been fueled by one simple thing: an unconditional love for animals.
          </p>
        </section>

        {/* Mission and Vision Section */}
        <section className="mt-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative w-full h-96 rounded-lg overflow-hidden shadow-xl">
             <Image
                src="https://placehold.co/600x800"
                alt="Happy dog playing"
                data-ai-hint="happy dog"
                layout="fill"
                objectFit="cover"
              />
          </div>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full mt-1">
                    <Target className="h-6 w-6" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold font-headline">Our Mission</h2>
                    <p className="mt-2 text-muted-foreground text-base">
                    To provide pet parents with a convenient, reliable, and joyful shopping experience by offering a curated selection of high-quality products. We believe that every pet deserves the best, and we're here to make that happen.
                    </p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-full mt-1">
                    <Eye className="h-6 w-6" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold font-headline">Our Vision</h2>
                    <p className="mt-2 text-muted-foreground text-base">
                    To build a vibrant community of pet lovers, united by a shared passion for animal welfare. We aim to be more than just a store; we want to be a resource, a guide, and a friend to every pet parent in India.
                    </p>
                </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mt-24 py-24 bg-secondary/50 border-y">
          <div className="container mx-auto">
            <h2 className="text-center text-3xl font-bold font-headline tracking-tight sm:text-4xl">Why Choose PetPal India?</h2>
            <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="p-8 bg-background rounded-lg shadow-md">
                <Heart className="mx-auto h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-headline font-semibold">Passion for Pets</h3>
                <p className="mt-2 text-muted-foreground">
                  We're a team of dedicated pet enthusiasts. We carefully select every product, ensuring it's something we'd proudly give to our own furry family members.
                </p>
              </div>
              <div className="p-8 bg-background rounded-lg shadow-md">
                <Users className="mx-auto h-12 w-12 text-primary" />
                <h3 className="mt-4 text-xl font-headline font-semibold">Community Focused</h3>
                <p className="mt-2 text-muted-foreground">
                  We're committed to supporting local shelters and rescue organizations. A portion of every sale goes towards helping animals in need.
                </p>
              </div>
              <div className="p-8 bg-background rounded-lg shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-4.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.44.25a2 2 0 0 1-2.12 0l-.17-.1a2 2 0 0 0-2.34.64l-4.44 7.68a2 2 0 0 0 .64 2.34l.17.1a2 2 0 0 1 0 2.12l-.25.44a2 2 0 0 1-1.73 1l-.18.08a2 2 0 0 0-2 2v4.44a2 2 0 0 0 2 2h4.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.44-.25a2 2 0 0 1 2.12 0l.17.1a2 2 0 0 0 2.34-.64l4.44-7.68a2 2 0 0 0-.64-2.34l-.17-.1a2 2 0 0 1 0-2.12l.25-.44a2 2 0 0 1 1.73-1l.18-.08a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-4.44Z" /><path d="m11.25 15.75-2.25-2.25" /><path d="m8.25 12.75 2.25 2.25 4.5-4.5" /></svg>
                <h3 className="mt-4 text-xl font-headline font-semibold">Quality Guaranteed</h3>
                <p className="mt-2 text-muted-foreground">
                  From nutritious food to durable toys, we stand behind the quality of our products. Your pet's health and happiness are our top priorities.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-24 text-center">
            <h2 className="text-3xl font-bold font-headline tracking-tight">Ready to Spoil Your Pet?</h2>
            <p className="mt-4 max-w-xl mx-auto text-muted-foreground">Browse our collection of hand-picked products and find the perfect items for your furry family member.</p>
            <Button asChild size="lg" className="mt-6">
                <Link href="/">Start Shopping</Link>
            </Button>
        </section>
      </div>
    </div>
  );
}
