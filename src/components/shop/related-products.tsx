import { products } from "@/lib/data/products";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { Reveal } from "@/components/shared/reveal";

export function RelatedProducts({
  category,
  currentSlug,
}: {
  category: string;
  currentSlug: string;
}) {
  const related = products
    .filter((p) => p.category === category && p.slug !== currentSlug)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="container-kira border-t border-border py-16 lg:py-24">
      <Reveal>
        <SectionHeading eyebrow="Continue a explorar" title="Também vai gostar" className="mb-10" />
      </Reveal>
      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {related.map((product, i) => (
          <Reveal key={product.slug} delay={i * 0.06}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
