import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

function CategoryCard({
  category,
  aspect = "aspect-[3/4]",
}: {
  category: (typeof categories)[number];
  aspect?: string;
}) {
  return (
    <Link
      href={`/loja?categoria=${category.slug}`}
      className={`group relative block w-full overflow-hidden rounded-2xl bg-muted ${aspect}`}
    >
      <Image
        src={category.image}
        alt={category.name}
        fill
        sizes="(min-width: 1024px) 45vw, 90vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent transition-colors group-hover:from-ink/85" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
        <div>
          <h3 className="font-heading text-xl text-cream sm:text-2xl">
            {category.name}
          </h3>
          <p className="mt-1 max-w-[16rem] text-sm text-cream/80">
            {category.description}
          </p>
        </div>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-cream/15 text-cream backdrop-blur transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
  );
}

export function CategoryGrid() {
  const [first, second, ...rest] = categories;

  return (
    <section className="container-kira py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Explorar"
          title="Compre por categoria"
          description="Da alfaiataria às malhas mais macias — encontre a peça certa para o momento certo."
          className="mb-10"
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Reveal>
          <CategoryCard category={first} aspect="aspect-[4/3]" />
        </Reveal>
        <Reveal delay={0.08}>
          <CategoryCard category={second} aspect="aspect-[4/3]" />
        </Reveal>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {rest.map((category, i) => (
          <Reveal key={category.slug} delay={0.1 + i * 0.06}>
            <CategoryCard category={category} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
