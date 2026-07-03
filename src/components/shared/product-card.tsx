"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/lib/store/cart-store";

export function ProductCard({
  product,
  className,
  priority,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
}) {
  const addItem = useCartStore((s) => s.addItem);

  function quickAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size: product.sizes[0],
      quantity: 1,
    });
  }

  return (
    <Link
      href={`/loja/${product.slug}`}
      className={cn("group flex flex-col", className)}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />

        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="rounded-full bg-background/90 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide backdrop-blur">
              Novo
            </span>
          )}
          {product.isBestseller && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide text-primary-foreground">
              Mais vendido
            </span>
          )}
        </div>

        <button
          onClick={quickAdd}
          aria-label={`Adicionar ${product.name} ao carrinho`}
          className="absolute bottom-3 right-3 flex size-10 translate-y-2 items-center justify-center rounded-full bg-background text-foreground opacity-0 shadow-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-primary hover:text-primary-foreground"
        >
          <Plus className="size-4" />
        </button>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-2">
        <div>
          <h3 className="font-heading text-[0.95rem] leading-tight">{product.name}</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">{product.color}</p>
        </div>
        <span className="shrink-0 text-[0.95rem] font-medium">
          {formatPrice(product.price)}
        </span>
      </div>
    </Link>
  );
}
