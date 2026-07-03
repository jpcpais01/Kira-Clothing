"use client";

import { categories } from "@/lib/data/categories";
import { FILTERABLE_SIZES, PRICE_RANGES, type PriceRangeId } from "@/lib/data/sizes";
import { cn } from "@/lib/utils";

function Pill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border text-foreground/75 hover:border-foreground/40 hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

export function FiltersPanel({
  selectedCategories,
  toggleCategory,
  selectedSizes,
  toggleSize,
  priceRange,
  setPriceRange,
  onClear,
  className,
}: {
  selectedCategories: string[];
  toggleCategory: (slug: string) => void;
  selectedSizes: string[];
  toggleSize: (size: string) => void;
  priceRange: PriceRangeId;
  setPriceRange: (id: PriceRangeId) => void;
  onClear: () => void;
  className?: string;
}) {
  const hasActiveFilters =
    selectedCategories.length > 0 || selectedSizes.length > 0 || priceRange !== "all";

  return (
    <div className={cn("flex flex-col gap-8", className)}>
      <div className="flex items-center justify-between">
        <h3 className="font-heading text-lg">Filtrar</h3>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
          >
            Limpar tudo
          </button>
        )}
      </div>

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Categoria
        </p>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Pill
              key={category.slug}
              active={selectedCategories.includes(category.slug)}
              onClick={() => toggleCategory(category.slug)}
            >
              {category.name}
            </Pill>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Tamanho
        </p>
        <div className="flex flex-wrap gap-2">
          {FILTERABLE_SIZES.map((size) => (
            <Pill
              key={size}
              active={selectedSizes.includes(size)}
              onClick={() => toggleSize(size)}
            >
              {size}
            </Pill>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Preço
        </p>
        <div className="flex flex-wrap gap-2">
          {PRICE_RANGES.map((range) => (
            <Pill
              key={range.id}
              active={priceRange === range.id}
              onClick={() => setPriceRange(range.id)}
            >
              {range.label}
            </Pill>
          ))}
        </div>
      </div>
    </div>
  );
}
