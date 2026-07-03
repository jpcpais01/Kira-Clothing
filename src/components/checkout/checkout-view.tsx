"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ShoppingBag } from "lucide-react";
import { useCartStore, cartSubtotal } from "@/lib/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const FREE_SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 4.9;

export function CheckoutView() {
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const [hydrated, setHydrated] = useState(false);
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  useEffect(() => {
    Promise.resolve(useCartStore.persist.rehydrate()).then(() => setHydrated(true));
  }, []);

  const subtotal = cartSubtotal(items);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setOrderNumber(`KIRA-${Math.floor(100000 + Math.random() * 900000)}`);
    clearCart();
  }

  if (!hydrated) return null;

  if (orderNumber) {
    return (
      <div className="container-kira flex flex-col items-center gap-4 py-24 text-center">
        <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-6" />
        </span>
        <h1 className="font-heading text-3xl font-medium">Encomenda confirmada</h1>
        <p className="max-w-sm text-muted-foreground">
          Obrigado pela sua compra. O número da sua encomenda é{" "}
          <span className="font-medium text-foreground">{orderNumber}</span>.
          Enviámos os detalhes para o seu email.
        </p>
        <Button
          size="lg"
          className="mt-4 h-11 px-7"
          nativeButton={false}
          render={<Link href="/loja" />}
        >
          Continuar a comprar
        </Button>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-kira flex flex-col items-center gap-4 py-24 text-center">
        <ShoppingBag className="size-10 text-muted-foreground" strokeWidth={1.2} />
        <h1 className="font-heading text-2xl">O seu carrinho está vazio</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Adicione algumas peças à sua lista antes de finalizar a compra.
        </p>
        <Button
          size="lg"
          className="mt-2 h-11 px-7"
          nativeButton={false}
          render={<Link href="/loja" />}
        >
          Explorar a coleção
        </Button>
      </div>
    );
  }

  return (
    <div className="container-kira py-12 lg:py-16">
      <h1 className="mb-10 font-heading text-3xl font-medium sm:text-4xl">
        Finalizar compra
      </h1>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_380px]">
        <form onSubmit={handleSubmit} className="order-2 flex flex-col gap-8 lg:order-1">
          <div>
            <p className="mb-4 font-heading text-lg">Dados de contacto</p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <Label htmlFor="nome">Nome completo</Label>
                <Input id="nome" required placeholder="O seu nome" />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" required placeholder="o.seu@email.com" />
              </div>
            </div>
          </div>

          <div>
            <p className="mb-4 font-heading text-lg">Morada de envio</p>
            <div className="grid grid-cols-1 gap-5">
              <div className="flex flex-col gap-2">
                <Label htmlFor="morada">Morada</Label>
                <Input id="morada" required placeholder="Rua, número, andar" />
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="codigo-postal">Código postal</Label>
                  <Input id="codigo-postal" required placeholder="0000-000" />
                </div>
                <div className="flex flex-col gap-2">
                  <Label htmlFor="cidade">Cidade</Label>
                  <Input id="cidade" required placeholder="Cidade" />
                </div>
              </div>
            </div>
          </div>

          <Button type="submit" size="lg" className="h-12">
            Confirmar encomenda · {formatPrice(total)}
          </Button>
        </form>

        <div className="order-1 h-fit rounded-2xl border border-border p-6 lg:order-2">
          <p className="mb-5 font-heading text-lg">Resumo da encomenda</p>
          <ul className="flex flex-col gap-4">
            {items.map((item) => (
              <li key={`${item.slug}-${item.size}`} className="flex gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                  <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-[0.65rem] text-background">
                    {item.quantity}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-center">
                  <p className="text-sm font-medium leading-tight">{item.name}</p>
                  <p className="text-xs text-muted-foreground">Tamanho {item.size}</p>
                </div>
                <span className="text-sm">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Envio</span>
              <span>{shipping === 0 ? "Grátis" : formatPrice(shipping)}</span>
            </div>
            <div className="mt-1 flex justify-between border-t border-border pt-3 font-heading text-base">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
