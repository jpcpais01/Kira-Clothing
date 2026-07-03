import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { products } from "@/lib/data/products";
import { categories } from "@/lib/data/categories";
import { ProductGallery } from "@/components/shop/product-gallery";
import { ProductPurchasePanel } from "@/components/shop/product-purchase-panel";
import { RelatedProducts } from "@/components/shop/related-products";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} · Kira`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.category);

  return (
    <div>
      <div className="container-kira flex items-center gap-1.5 pt-6 text-sm text-muted-foreground">
        <Link href="/loja" className="hover:text-foreground">
          Loja
        </Link>
        <ChevronRight className="size-3.5" />
        {category && (
          <>
            <Link
              href={`/loja?categoria=${category.slug}`}
              className="hover:text-foreground"
            >
              {category.name}
            </Link>
            <ChevronRight className="size-3.5" />
          </>
        )}
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="container-kira grid grid-cols-1 gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-12">
        <ProductGallery images={product.gallery} name={product.name} />
        <ProductPurchasePanel product={product} />
      </div>

      <RelatedProducts category={product.category} currentSlug={product.slug} />
    </div>
  );
}
