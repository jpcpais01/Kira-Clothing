"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { categories } from "@/lib/data/categories";

const links = [
  { href: "/loja?filtro=novidades", label: "Novidades" },
  { href: "/loja", label: "Loja" },
  { href: "/sobre", label: "Sobre" },
  { href: "/contacto", label: "Contacto" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <button
        onClick={() => setOpen(true)}
        aria-label="Abrir menu"
        className="flex size-9 items-center justify-center rounded-full hover:bg-muted lg:hidden"
      >
        <Menu className="size-5" strokeWidth={1.5} />
      </button>
      <SheetContent
        side="left"
        className="gap-0 p-0 data-[side=left]:w-[85vw] data-[side=left]:max-w-xs"
      >
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="font-heading text-2xl font-medium italic">
            Kira
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col px-5 py-4">
          <ul className="flex flex-col gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <SheetClose
                  render={
                    <Link
                      href={link.href}
                      className="block py-2.5 font-heading text-lg"
                    />
                  }
                >
                  {link.label}
                </SheetClose>
              </li>
            ))}
          </ul>

          <p className="mb-2 mt-6 text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Categorias
          </p>
          <ul className="flex flex-col gap-1">
            {categories.map((category) => (
              <li key={category.slug}>
                <SheetClose
                  render={
                    <Link
                      href={`/loja?categoria=${category.slug}`}
                      className="block py-2 text-sm text-foreground/80 hover:text-foreground"
                    />
                  }
                >
                  {category.name}
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
