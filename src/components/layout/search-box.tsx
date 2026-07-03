"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { products } from "@/lib/data/products";
import { formatPrice, cn } from "@/lib/utils";

export function SearchBox() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const matches = useMemo(() => {
    if (query.trim().length < 2) return [];
    const q = query.trim().toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      )
      .slice(0, 4);
  }, [query]);

  function openSearch() {
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closeSearch() {
    setOpen(false);
    setQuery("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/loja?pesquisa=${encodeURIComponent(query.trim())}`);
    closeSearch();
  }

  return (
    <div className="relative">
      <button
        onClick={openSearch}
        aria-label="Pesquisar"
        className="flex size-9 items-center justify-center rounded-full transition-colors hover:bg-muted"
      >
        <Search className="size-[1.1rem]" strokeWidth={1.5} />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-[2px]"
              onClick={closeSearch}
            />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="absolute right-0 top-12 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-2xl border border-border bg-popover p-3 shadow-xl sm:w-96"
            >
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <Search className="size-4 shrink-0 text-muted-foreground" />
                <input
                  ref={inputRef}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Pesquisar peças, ex. vestido linho..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Fechar pesquisa"
                  className="shrink-0 rounded-full p-1 hover:bg-muted"
                >
                  <X className="size-4" />
                </button>
              </form>

              {matches.length > 0 && (
                <ul className="mt-3 flex flex-col gap-1 border-t border-border pt-3">
                  {matches.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/loja/${p.slug}`}
                        onClick={closeSearch}
                        className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-muted"
                      >
                        <div className="relative size-11 shrink-0 overflow-hidden rounded-md bg-muted">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm">{p.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatPrice(p.price)}
                          </p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {query.trim().length >= 2 && matches.length === 0 && (
                <p className={cn("mt-3 border-t border-border pt-3 text-sm text-muted-foreground")}>
                  Sem resultados para “{query}”.
                </p>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
