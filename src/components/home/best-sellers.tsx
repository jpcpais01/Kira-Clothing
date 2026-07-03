import { products } from "@/lib/data/products";
import { SectionHeading } from "@/components/shared/section-heading";
import { ProductCard } from "@/components/shared/product-card";
import { Reveal } from "@/components/shared/reveal";

export function BestSellers() {
  const bestsellers = products.filter((p) => p.isBestseller);

  return (
    <section className="bg-secondary/50 py-16 lg:py-24">
      <div className="container-kira">
        <Reveal>
          <SectionHeading
            eyebrow="Preferidos"
            title="Mais vendidos"
            description="As peças que as nossas clientes voltam a comprar."
            className="mb-10"
          />
        </Reveal>

        <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {bestsellers.map((product, i) => (
            <Reveal
              key={product.slug}
              delay={i * 0.06}
              className="w-[68vw] shrink-0 snap-start sm:w-auto"
            >
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
