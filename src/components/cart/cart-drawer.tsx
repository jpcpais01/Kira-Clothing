"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useCartStore, cartSubtotal } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const closeCart = useCartStore((s) => s.closeCart);
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const subtotal = cartSubtotal(items);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
      <SheetContent
        side="right"
        className="gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="flex items-center gap-2 text-lg">
            <ShoppingBag className="size-5" />
            O seu carrinho
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" strokeWidth={1.2} />
            <p className="text-sm text-muted-foreground">
              O seu carrinho está vazio, por agora.
            </p>
            <SheetClose
              render={
                <Button
                  variant="secondary"
                  size="sm"
                  className="mt-2"
                  nativeButton={false}
                  render={<Link href="/loja" />}
                />
              }
            >
              Explorar a coleção
            </SheetClose>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-5">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={`${item.slug}-${item.size}`}
                      layout
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="flex gap-4"
                    >
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-lg bg-muted">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-heading text-sm font-medium leading-tight">
                              {item.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              Tamanho {item.size}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem(item.slug, item.size)}
                            className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                          >
                            Remover
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center gap-1 rounded-full border border-border">
                            <button
                              aria-label="Diminuir quantidade"
                              className="flex size-7 items-center justify-center rounded-full hover:bg-muted"
                              onClick={() =>
                                updateQuantity(item.slug, item.size, item.quantity - 1)
                              }
                            >
                              <Minus className="size-3.5" />
                            </button>
                            <span className="w-4 text-center text-sm">
                              {item.quantity}
                            </span>
                            <button
                              aria-label="Aumentar quantidade"
                              className="flex size-7 items-center justify-center rounded-full hover:bg-muted"
                              onClick={() =>
                                updateQuantity(item.slug, item.size, item.quantity + 1)
                              }
                            >
                              <Plus className="size-3.5" />
                            </button>
                          </div>
                          <span className="font-heading text-sm">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            </div>

            <div className="border-t border-border px-5 py-4">
              <div className="mb-1 flex items-center justify-between text-sm text-muted-foreground">
                <span>Portes de envio</span>
                <span>Calculados no checkout</span>
              </div>
              <div className="mb-4 flex items-center justify-between font-heading text-lg">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <SheetClose
                render={
                  <Button
                    size="lg"
                    className="w-full"
                    nativeButton={false}
                    render={<Link href="/checkout" />}
                  />
                }
              >
                Finalizar compra
              </SheetClose>
              <SheetClose
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="mt-2 w-full"
                    nativeButton={false}
                    render={<Link href="/loja" />}
                  />
                }
              >
                Continuar a comprar
              </SheetClose>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
