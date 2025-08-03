'use client';

import Link from 'next/link';
import { PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export function Footer() {
    const { toast } = useToast();

    const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const emailInput = e.currentTarget.elements.namedItem('email') as HTMLInputElement;
        toast({
            title: "Subscribed!",
            description: `Thanks for joining! We'll send updates to ${emailInput.value}.`,
        });
        (e.target as HTMLFormElement).reset();
    };

  return (
    <footer className="bg-secondary/50 text-card-foreground border-t">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
                <Link href="/" className="flex items-center gap-2">
                    <PawPrint className="h-6 w-6 text-primary" />
                    <span className="font-bold font-headline text-lg">PetPal India</span>
                </Link>
                <p className="mt-4 text-sm text-muted-foreground max-w-xs">
                    Your one-stop shop for everything your pet needs to live a happy and healthy life.
                </p>
            </div>
          
            <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                  <p className="font-semibold font-headline">Shop</p>
                  <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                    <Link href="/category/food" className="hover:text-primary transition-colors">Food</Link>
                    <Link href="/category/toys" className="hover:text-primary transition-colors">Toys</Link>
                    <Link href="/category/grooming" className="hover:text-primary transition-colors">Grooming</Link>
                    <Link href="/category/health" className="hover:text-primary transition-colors">Health</Link>
                    <Link href="/category/deals" className="hover:text-primary transition-colors">Deals</Link>
                  </nav>
                </div>
                <div>
                  <p className="font-semibold font-headline">About</p>
                  <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                    <Link href="/about" className="hover:text-primary transition-colors">Our Story</Link>
                    <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
                    <Link href="/faq" className="hover:text-primary transition-colors">FAQs</Link>
                  </nav>
                </div>
                <div>
                  <p className="font-semibold font-headline">Support</p>
                  <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                    <Link href="/shipping" className="hover:text-primary transition-colors">Shipping & Returns</Link>
                    <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
                  </nav>
                </div>
                 <div>
                    <p className="font-semibold font-headline">Stay in touch</p>
                    <form className="mt-4" onSubmit={handleSubscribe}>
                        <p className="text-sm text-muted-foreground">Subscribe for deals and updates.</p>
                        <div className="mt-2 flex gap-2">
                        <Input type="email" name="email" placeholder="Your email" required />
                        <Button type="submit" size="icon" aria-label="Subscribe">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="m3 3 3 9-3 9 19-9Z"/><path d="M6 12h16"/></svg>
                        </Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PetPal India. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
