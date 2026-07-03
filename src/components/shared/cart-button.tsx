"use client";

import { ShoppingBag } from "lucide-react";
import { useCartStore, cartCount } from "@/lib/store/cart-store";
import { cn } from "@/lib/utils";

export function CartButton({ className }: { className?: string }) {
  const items = useCartStore((s) => s.items);
  const toggleCart = useCartStore((s) => s.toggleCart);
  const count = cartCount(items);

  return (
    <button
      onClick={toggleCart}
      aria-label="Abrir carrinho"
      className={cn(
        "relative flex size-9 items-center justify-center rounded-full transition-colors hover:bg-muted",
        className
      )}
    >
      <ShoppingBag className="size-[1.15rem]" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-primary text-[0.6rem] font-medium text-primary-foreground">
          {count}
        </span>
      )}
    </button>
  );
}
