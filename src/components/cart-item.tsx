'use client';

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Trash2, Plus, Minus } from "lucide-react";
import { useCart, type CartItem as CartItemType } from "@/context/cart-provider";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();
  const productURL = `/products/${item.categorySlug}/${item.slug}`;

  return (
    <Card className="flex items-center p-4 gap-4 bg-card">
      <div className="relative h-24 w-24 rounded-md overflow-hidden flex-shrink-0">
        <Image src={item.image} alt={item.name} fill className="object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <Link href={productURL} className="font-semibold hover:text-primary truncate">{item.name}</Link>
        <p className="text-muted-foreground text-sm">{item.category}</p>
        <p className="font-bold mt-1 text-primary">₹{item.price.toLocaleString()}</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity - 1)}>
          <Minus className="h-4 w-4"/>
        </Button>
        <Input 
          type="number"
          value={item.quantity}
          onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 0)}
          className="h-8 w-14 text-center bg-background"
          min="0"
        />
        <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
          <Plus className="h-4 w-4"/>
        </Button>
      </div>
      <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}>
        <Trash2 className="h-5 w-5" />
      </Button>
    </Card>
  );
}
