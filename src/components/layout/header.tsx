'use client';

import Link from 'next/link';
import { PawPrint, Search, ShoppingCart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/cart-provider';
import { Badge } from '@/components/ui/badge';
import { CartSheet } from '../cart-sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { Sheet, SheetTrigger } from '../ui/sheet';
import { products } from '@/lib/products';
import { ThemeToggle } from '../theme-toggle';

const categories = ['Food', 'Toys', 'Grooming', 'Health'];

const navLinks = categories.map(category => {
  const count = products.filter(p => p.category === category).length;
  return {
    href: `/category/${category.toLowerCase()}`,
    label: category,
    count: count
  };
});

navLinks.push({ href: '/category/deals', label: 'Deals', count: 0 });

export function Header() {
  const { cartItems } = useCart();
  const isMobile = useIsMobile();
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <PawPrint className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline text-lg">PetPal India</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary flex items-center gap-1.5"
            >
              {link.label}
              {link.count > 0 && <Badge variant="secondary" className="rounded-full h-5 w-5 justify-center p-0">{link.count}</Badge>}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          <div className="hidden sm:block w-full max-w-xs">
            <form>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="w-full appearance-none bg-muted pl-8 shadow-none"
                />
              </div>
            </form>
          </div>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <Button variant="ghost" size="icon" asChild>
              <Link href="/login">
                <User className="h-5 w-5" />
                <span className="sr-only">Login</span>
              </Link>
            </Button>

            {isMobile ? (
                 <Sheet>
                    <SheetTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <ShoppingCart className="h-5 w-5" />
                            {totalQuantity > 0 && (
                                <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 w-5 justify-center rounded-full p-0">
                                {totalQuantity}
                                </Badge>
                            )}
                            <span className="sr-only">Open cart</span>
                        </Button>
                    </SheetTrigger>
                    <CartSheet />
                 </Sheet>
            ) : (
                <Button variant="ghost" size="icon" className="relative" asChild>
                    <Link href="/cart">
                        <ShoppingCart className="h-5 w-5" />
                        {totalQuantity > 0 && (
                        <Badge variant="destructive" className="absolute -right-2 -top-2 h-5 w-5 justify-center rounded-full p-0">
                            {totalQuantity}
                        </Badge>
                        )}
                        <span className="sr-only">View cart</span>
                    </Link>
                </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
