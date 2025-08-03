'use client';

import Link from 'next/link';
import { PawPrint } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground border-t">
      <div className="container mx-auto max-w-screen-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <PawPrint className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">PetPal India</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your one-stop shop for everything your pet needs to live a happy and healthy life.
            </p>
            <div className="mt-6 flex space-x-4">
              {/* Add social media links here */}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 lg:col-span-2 lg:grid-cols-4">
            <div>
              <p className="font-medium font-headline">Shop</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link href="/category/food" className="hover:text-primary">Food</Link>
                <Link href="/category/toys" className="hover:text-primary">Toys</Link>
                <Link href="/category/grooming" className="hover:text-primary">Grooming</Link>
                <Link href="/category/health" className="hover:text-primary">Health</Link>
              </nav>
            </div>
            <div>
              <p className="font-medium font-headline">About Us</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link href="/about" className="hover:text-primary">Our Story</Link>
                <Link href="/contact" className="hover:text-primary">Contact</Link>
                <Link href="/faq" className="hover:text-primary">FAQs</Link>
              </nav>
            </div>
            <div>
              <p className="font-medium font-headline">Support</p>
              <nav className="mt-4 flex flex-col space-y-2 text-sm text-muted-foreground">
                <Link href="/shipping" className="hover:text-primary">Shipping & Returns</Link>
                <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
                <Link href="/terms" className="hover:text-primary">Terms of Service</Link>
              </nav>
            </div>
            <div>
              <p className="font-medium font-headline">Stay in touch</p>
              <form className="mt-4">
                <p className="text-sm text-muted-foreground">Subscribe to our newsletter for deals and updates.</p>
                <div className="mt-2 flex gap-2">
                  <Input type="email" placeholder="Your email" className="flex-1" />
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
