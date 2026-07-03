import type { Metadata } from "next";
import { ShopGrid } from "@/components/shop/shop-grid";

export const metadata: Metadata = {
  title: "Loja",
  description: "Explore toda a coleção Kira: vestidos, malhas, casacos, calças e acessórios.",
};

export default async function LojaPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; filtro?: string; pesquisa?: string }>;
}) {
  const params = await searchParams;

  return (
    <ShopGrid
      initialCategory={params.categoria}
      initialNewOnly={params.filtro === "novidades"}
      initialQuery={params.pesquisa}
    />
  );
}
