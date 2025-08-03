'use client';

import Link from 'next/link';
import { PawPrint, Search, ShoppingCart, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/context/cart-provider';
import { Badge } from '@/components/ui/badge';
import { CartSheet } from '../cart-sheet';
import { Sheet, SheetTrigger, SheetContent, SheetClose } from '../ui/sheet';
import { ThemeToggle } from '../theme-toggle';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navLinks = [
    { href: '/category/food', label: 'Food'},
    { href: '/category/toys', label: 'Toys'},
    { href: '/category/grooming', label: 'Grooming'},
    { href: '/category/health', label: 'Health'},
    { href: '/category/deals', label: 'Deals'},
]

export function Header() {
  const { cartItems } = useCart();
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center">
        <Link href="/" className="flex items-center gap-2 mr-6">
          <PawPrint className="h-6 w-6 text-primary" />
          <span className="font-bold font-headline hidden sm:inline-block">PetPal India</span>
        </Link>
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden mr-auto">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open Menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="flex flex-col gap-4 py-4">
                     <Link href="/" className="flex items-center gap-2 mb-4">
                        <PawPrint className="h-6 w-6 text-primary" />
                        <span className="font-bold font-headline">PetPal India</span>
                    </Link>
                    {navLinks.map((link) => (
                        <SheetClose asChild key={link.href}>
                             <Link
                                href={link.href}
                                className="transition-colors text-lg hover:text-primary"
                                >
                                {link.label}
                            </Link>
                        </SheetClose>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
        

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
            <div className="relative flex-1 max-w-xs ml-auto hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search products..."
                    className="w-full rounded-full bg-secondary pl-9"
                />
            </div>
          
          <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                    <ShoppingCart className="h-5 w-5" />
                    {totalQuantity > 0 && (
                        <Badge variant="destructive" className="absolute -right-1 -top-1 h-5 w-5 text-xs justify-center rounded-full p-0">
                        {totalQuantity}
                        </Badge>
                    )}
                    <span className="sr-only">Open cart</span>
                </Button>
            </SheetTrigger>
            <CartSheet />
          </Sheet>
          
          <ThemeToggle />
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
                <span className="sr-only">User Menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/account">Profile</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/account">Orders</Link></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild><Link href="/login">Log In</Link></DropdownMenuItem>
              <DropdownMenuItem asChild><Link href="/signup">Sign Up</Link></DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        </div>
      </div>
    </header>
  );
}
