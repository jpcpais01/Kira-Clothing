import { unsplash } from "@/lib/images";
import type { Category } from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "vestidos",
    name: "Vestidos",
    description: "Formas fluidas para todos os momentos do dia.",
    image: unsplash("1521572163474-6864f9cf17ab"),
  },
  {
    slug: "casacos-blazers",
    name: "Casacos & Blazers",
    description: "Estrutura e conforto para os dias mais frios.",
    image: unsplash("1445205170230-053b83016050"),
  },
  {
    slug: "malhas",
    name: "Malhas & Camisolas",
    description: "Texturas macias, feitas para durar estações.",
    image: unsplash("1441984904996-e0b6ba687e04"),
  },
  {
    slug: "calcas-saias",
    name: "Calças & Saias",
    description: "Alfaiataria descontraída para o dia a dia.",
    image: unsplash("1483985988355-763728e1935b"),
  },
  {
    slug: "acessorios",
    name: "Acessórios",
    description: "Os detalhes finais que completam o look.",
    image: unsplash("1529139574466-a303027c1d8b"),
  },
];
