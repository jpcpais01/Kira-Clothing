"use client";

import { useState } from "react";
import { Check, Minus, Plus } from "lucide-react";
import type { Product } from "@/lib/types";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useCartStore } from "@/lib/store/cart-store";
import { SizeGuide } from "@/components/shop/size-guide";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const [size, setSize] = useState<string | null>(
    product.sizes.length === 1 ? product.sizes[0] : null
  );
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  function handleAddToCart() {
    if (!size) return;
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      quantity,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        {product.isNew && (
          <span className="mb-2 inline-block rounded-full bg-secondary px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide text-secondary-foreground">
            Novo
          </span>
        )}
        <h1 className="font-heading text-3xl font-medium sm:text-4xl">{product.name}</h1>
        <p className="mt-2 text-lg">{formatPrice(product.price)}</p>
        <p className="mt-1 text-sm text-muted-foreground">Cor: {product.color}</p>
      </div>

      <p className="max-w-md leading-relaxed text-muted-foreground">
        {product.description}
      </p>

      <div>
        <div className="mb-2.5 flex items-center justify-between">
          <p className="text-sm font-medium">Tamanho</p>
          {product.sizes.length > 1 && <SizeGuide />}
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={cn(
                "flex h-10 min-w-10 items-center justify-center rounded-full border px-3 text-sm transition-colors",
                size === s
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:border-foreground/40"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 rounded-full border border-border">
          <button
            aria-label="Diminuir quantidade"
            className="flex size-10 items-center justify-center rounded-full hover:bg-muted"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          >
            <Minus className="size-4" />
          </button>
          <span className="w-6 text-center text-sm">{quantity}</span>
          <button
            aria-label="Aumentar quantidade"
            className="flex size-10 items-center justify-center rounded-full hover:bg-muted"
            onClick={() => setQuantity((q) => q + 1)}
          >
            <Plus className="size-4" />
          </button>
        </div>
        <Button size="lg" className="h-11 flex-1" onClick={handleAddToCart} disabled={!size}>
          {justAdded ? (
            <span className="flex items-center gap-1.5">
              <Check className="size-4" /> Adicionado
            </span>
          ) : (
            "Adicionar ao carrinho"
          )}
        </Button>
      </div>
      {!size && (
        <p className="-mt-3 text-xs text-muted-foreground">Escolha um tamanho para continuar.</p>
      )}

      <Accordion defaultValue={["detalhes"]} className="mt-2 border-t border-border">
        <AccordionItem value="detalhes">
          <AccordionTrigger>Detalhes</AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-1.5 text-muted-foreground">
              {product.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="cuidados">
          <AccordionTrigger>Materiais & Cuidados</AccordionTrigger>
          <AccordionContent>
            <p className="text-muted-foreground">{product.care}</p>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="envio">
          <AccordionTrigger>Envio & Devoluções</AccordionTrigger>
          <AccordionContent>
            <p className="text-muted-foreground">
              Envio grátis em encomendas acima de 75€, entrega em 2 a 4 dias
              úteis em Portugal Continental. Trocas e devoluções gratuitas até
              30 dias após a receção.
            </p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
