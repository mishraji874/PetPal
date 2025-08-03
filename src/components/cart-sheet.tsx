'use client';

import { useCart } from "@/context/cart-provider";
import { Button } from "@/components/ui/button";
import { SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { ScrollArea } from "./ui/scroll-area";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { Package } from "lucide-react";

export function CartSheet() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();
    const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    return (
        <SheetContent className="flex w-full flex-col pr-0 sm:max-w-lg">
            <SheetHeader className="px-6">
                <SheetTitle>Cart ({cartItems.length})</SheetTitle>
            </SheetHeader>
            <Separator />
            {cartItems.length > 0 ? (
                <>
                    <ScrollArea className="flex-1">
                        <div className="flex flex-col gap-4 p-6">
                        {cartItems.map((item) => (
                            <div key={item.id} className="flex items-center gap-4">
                                <div className="relative h-16 w-16 rounded-md overflow-hidden">
                                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium text-sm">{item.name}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                         <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                                         <span>{item.quantity}</span>
                                         <Button variant="outline" size="icon" className="h-6 w-6" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold">₹{(item.price * item.quantity).toLocaleString()}</p>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground" onClick={() => removeFromCart(item.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        ))}
                        </div>
                    </ScrollArea>
                    <SheetFooter className="p-6 pt-4 bg-background border-t">
                       <div className="w-full space-y-4">
                            <div className="flex justify-between text-lg font-semibold">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toLocaleString()}</span>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Button variant="outline" asChild><Link href="/cart">View Cart</Link></Button>
                                <Button asChild><Link href="/checkout">Checkout</Link></Button>
                            </div>
                       </div>
                    </SheetFooter>
                </>
            ) : (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
                    <Package className="h-20 w-20 text-muted-foreground" />
                    <h3 className="font-semibold">Your cart is empty</h3>
                    <Button asChild variant="link">
                        <Link href="/">Start shopping</Link>
                    </Button>
                </div>
            )}
        </SheetContent>
    );
}
