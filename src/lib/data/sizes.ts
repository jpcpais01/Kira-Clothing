export const FILTERABLE_SIZES = ["XS", "S", "M", "L", "XL"];

export const PRICE_RANGES = [
  { id: "all", label: "Todos os preços", min: 0, max: Infinity },
  { id: "0-50", label: "Até 50€", min: 0, max: 50 },
  { id: "50-100", label: "50€ – 100€", min: 50, max: 100 },
  { id: "100+", label: "Mais de 100€", min: 100, max: Infinity },
] as const;

export type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];

export const SORT_OPTIONS = [
  { id: "recomendados", label: "Recomendados" },
  { id: "novidades", label: "Novidades primeiro" },
  { id: "preco-asc", label: "Preço: menor para maior" },
  { id: "preco-desc", label: "Preço: maior para menor" },
] as const;

export type SortId = (typeof SORT_OPTIONS)[number]["id"];
