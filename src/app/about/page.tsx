import { PawPrint, Users, Heart } from 'lucide-react';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6 py-16">
        {/* Hero Section */}
        <section className="text-center">
          <PawPrint className="mx-auto h-16 w-16 text-primary" />
          <h1 className="mt-4 text-4xl md:text-5xl font-bold font-headline">Our Story</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            From a small passion project to a leading online destination for pet lovers across India, our journey has been fueled by one simple thing: love for animals.
          </p>
        </section>

        {/* Mission and Vision Section */}
        <section className="mt-20 grid md:grid-cols-2 gap-12 items-center">
          <div className="relative w-full h-80 rounded-lg overflow-hidden shadow-xl">
             <Image
                src="https://placehold.co/600x400"
                alt="Happy dog playing"
                data-ai-hint="happy dog"
                layout="fill"
                objectFit="cover"
              />
          </div>
          <div>
            <h2 className="text-3xl font-bold font-headline">Our Mission</h2>
            <p className="mt-4 text-muted-foreground">
              To provide pet parents with a convenient, reliable, and joyful shopping experience by offering a curated selection of high-quality products. We believe that every pet deserves the best, and we're here to make that happen.
            </p>
            <h2 className="mt-8 text-3xl font-bold font-headline">Our Vision</h2>
            <p className="mt-4 text-muted-foreground">
              To build a vibrant community of pet lovers, united by a shared passion for animal welfare. We aim to be more than just a store; we want to be a resource, a guide, and a friend to every pet parent in India.
            </p>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="mt-20">
          <h2 className="text-center text-3xl font-bold font-headline">Why Choose PetPal India?</h2>
          <div className="mt-12 grid sm:grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 bg-card rounded-lg shadow-md">
              <Heart className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">Passion for Pets</h3>
              <p className="mt-2 text-muted-foreground">
                We're a team of dedicated pet enthusiasts. We carefully select every product, ensuring it's something we'd proudly give to our own furry family members.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-md">
              <Users className="mx-auto h-12 w-12 text-primary" />
              <h3 className="mt-4 text-xl font-semibold">Community Focused</h3>
              <p className="mt-2 text-muted-foreground">
                We're committed to supporting local shelters and rescue organizations. A portion of every sale goes towards helping animals in need.
              </p>
            </div>
            <div className="p-6 bg-card rounded-lg shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-4.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.44.25a2 2 0 0 1-2.12 0l-.17-.1a2 2 0 0 0-2.34.64l-4.44 7.68a2 2 0 0 0 .64 2.34l.17.1a2 2 0 0 1 0 2.12l-.25.44a2 2 0 0 1-1.73 1l-.18.08a2 2 0 0 0-2 2v4.44a2 2 0 0 0 2 2h4.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.44-.25a2 2 0 0 1 2.12 0l.17.1a2 2 0 0 0 2.34-.64l4.44-7.68a2 2 0 0 0-.64-2.34l-.17-.1a2 2 0 0 1 0-2.12l.25-.44a2 2 0 0 1 1.73-1l.18-.08a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2h-4.44Z" /><path d="m11.25 15.75-2.25-2.25" /><path d="m8.25 12.75 2.25 2.25 4.5-4.5" /></svg>
              <h3 className="mt-4 text-xl font-semibold">Quality Guaranteed</h3>
              <p className="mt-2 text-muted-foreground">
                From nutritious food to durable toys, we stand behind the quality of our products. Your pet's health and happiness are our top priorities.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
