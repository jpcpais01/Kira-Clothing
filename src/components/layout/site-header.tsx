"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/use-scrolled";
import { categories } from "@/lib/data/categories";
import { Logo } from "@/components/shared/logo";
import { CartButton } from "@/components/shared/cart-button";
import { SearchBox } from "@/components/layout/search-box";
import { MobileNav } from "@/components/layout/mobile-nav";
import { AnnouncementBar } from "@/components/layout/announcement-bar";

export function SiteHeader() {
  const scrolled = useScrolled();

  return (
    <div className="sticky top-0 z-40">
      <AnnouncementBar />
      <header
        className={cn(
          "border-b border-transparent bg-background/90 backdrop-blur-md transition-shadow",
          scrolled && "border-border shadow-[0_1px_0_0_rgba(0,0,0,0.02)]"
        )}
      >
        <div className="container-kira flex h-16 items-center justify-between gap-4 sm:h-[4.5rem]">
          <div className="flex items-center gap-2">
            <MobileNav />
            <Logo />
          </div>

          <nav className="hidden items-center gap-8 lg:flex">
            <Link
              href="/loja?filtro=novidades"
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              Novidades
            </Link>
            <div className="group relative">
              <Link
                href="/loja"
                className="flex items-center py-2 text-sm text-foreground/80 transition-colors hover:text-foreground"
              >
                Loja
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-56 -translate-x-1/2 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-border bg-popover p-2 shadow-xl">
                  {categories.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/loja?categoria=${category.slug}`}
                      className="block rounded-lg px-3 py-2 text-sm hover:bg-muted"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            <Link
              href="/sobre"
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              Sobre
            </Link>
            <Link
              href="/contacto"
              className="text-sm text-foreground/80 transition-colors hover:text-foreground"
            >
              Contacto
            </Link>
          </nav>

          <div className="flex items-center gap-1">
            <SearchBox />
            <CartButton />
          </div>
        </div>
      </header>
    </div>
  );
}
