import { products } from "@/lib/data/products";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { Reveal } from "@/components/shared/reveal";

export function FeaturedProducts() {
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <section className="container-kira py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Chegou agora"
          title="Novidades"
          link={{ href: "/loja?filtro=novidades", label: "Ver todas as novidades" }}
          className="mb-10"
        />
      </Reveal>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {newArrivals.map((product, i) => (
          <Reveal key={product.slug} delay={i * 0.06}>
            <ProductCard product={product} priority={i < 2} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
