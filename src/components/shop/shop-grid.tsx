"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { products } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { PRICE_RANGES, SORT_OPTIONS, type PriceRangeId, type SortId } from "@/lib/data/sizes";
import { FiltersPanel } from "@/components/shop/filters-panel";
import { ProductCard } from "@/components/shared/product-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

const PAGE_SIZE = 8;

export function ShopGrid({
  initialCategory,
  initialNewOnly,
  initialQuery,
}: {
  initialCategory?: string;
  initialNewOnly?: boolean;
  initialQuery?: string;
}) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    initialCategory ? [initialCategory] : []
  );
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRangeId>("all");
  const [sort, setSort] = useState<SortId>(initialNewOnly ? "novidades" : "recomendados");
  const [newOnly, setNewOnly] = useState(Boolean(initialNewOnly));
  const [query] = useState(initialQuery ?? "");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const activeRange = PRICE_RANGES.find((r) => r.id === priceRange)!;

  const filtered = useMemo(() => {
    let list = products.slice();

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q));
    }
    if (newOnly) {
      list = list.filter((p) => p.isNew);
    }
    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedSizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
    }
    list = list.filter((p) => p.price >= activeRange.min && p.price <= activeRange.max);

    switch (sort) {
      case "preco-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "preco-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "novidades":
        list.sort((a, b) => Number(b.isNew) - Number(a.isNew));
        break;
      default:
        list.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
    }

    return list;
  }, [query, newOnly, selectedCategories, selectedSizes, activeRange, sort]);

  const visible = filtered.slice(0, visibleCount);

  function toggleCategory(slug: string) {
    setVisibleCount(PAGE_SIZE);
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  }

  function toggleSize(size: string) {
    setVisibleCount(PAGE_SIZE);
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  }

  function handleSetPriceRange(id: PriceRangeId) {
    setVisibleCount(PAGE_SIZE);
    setPriceRange(id);
  }

  function clearFilters() {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setPriceRange("all");
    setNewOnly(false);
    setVisibleCount(PAGE_SIZE);
  }

  const currentCategoryName = categories.find((c) =>
    selectedCategories.length === 1 ? c.slug === selectedCategories[0] : false
  )?.name;

  return (
    <div className="container-kira py-10 lg:py-14">
      <div className="mb-8 flex flex-col gap-2">
        <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
          Loja
        </span>
        <h1 className="font-heading text-3xl font-medium sm:text-4xl">
          {currentCategoryName ?? "Toda a coleção"}
        </h1>
        {query && (
          <p className="text-sm text-muted-foreground">
            Resultados para &ldquo;{query}&rdquo;
          </p>
        )}
      </div>

      {newOnly && (
        <div className="mb-6 flex">
          <button
            onClick={() => setNewOnly(false)}
            className="flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground"
          >
            Novidades
            <X className="size-3.5" />
          </button>
        </div>
      )}

      <div className="mb-8 flex items-center justify-between gap-4 border-y border-border py-3">
        <p className="text-sm text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "peça" : "peças"}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setMobileFiltersOpen(true)}
          >
            <SlidersHorizontal className="size-3.5" />
            Filtrar
          </Button>
          <Select value={sort} onValueChange={(v) => setSort(v as SortId)}>
            <SelectTrigger size="sm" className="min-w-40">
              <SelectValue placeholder="Ordenar" />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <FiltersPanel
            selectedCategories={selectedCategories}
            toggleCategory={toggleCategory}
            selectedSizes={selectedSizes}
            toggleSize={toggleSize}
            priceRange={priceRange}
            setPriceRange={handleSetPriceRange}
            onClear={clearFilters}
          />
        </aside>

        <div>
          {visible.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-24 text-center">
              <p className="font-heading text-xl">Sem peças com estes filtros</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Tente remover alguns filtros para ver mais resultados.
              </p>
              <Button variant="secondary" size="sm" onClick={clearFilters}>
                Limpar filtros
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3">
                {visible.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>

              {visibleCount < filtered.length && (
                <div className="mt-12 flex justify-center">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  >
                    Ver mais peças
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
        <SheetContent
          side="left"
          className="overflow-y-auto p-0 data-[side=left]:w-[85vw] data-[side=left]:max-w-xs"
        >
          <SheetHeader className="border-b border-border px-5 py-4">
            <SheetTitle>Filtrar</SheetTitle>
          </SheetHeader>
          <div className="px-5 py-5">
            <FiltersPanel
              selectedCategories={selectedCategories}
              toggleCategory={toggleCategory}
              selectedSizes={selectedSizes}
              toggleSize={toggleSize}
              priceRange={priceRange}
              setPriceRange={handleSetPriceRange}
              onClear={clearFilters}
            />
            <Button className="mt-8 w-full" onClick={() => setMobileFiltersOpen(false)}>
              Ver {filtered.length} {filtered.length === 1 ? "peça" : "peças"}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
