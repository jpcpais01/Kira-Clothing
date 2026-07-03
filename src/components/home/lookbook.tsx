import Image from "next/image";
import Link from "next/link";
import { unsplash } from "@/lib/images";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

const looks = [
  {
    label: "Look 01",
    title: "Dias de linho",
    href: "/loja?categoria=vestidos",
    image: unsplash("1571945153237-4929e783af4a", 1200),
    offset: "",
  },
  {
    label: "Look 02",
    title: "Camadas de inverno",
    href: "/loja?categoria=casacos-blazers",
    image: unsplash("1552346154-21d32810aba3", 1200),
    offset: "sm:mt-12",
  },
  {
    label: "Look 03",
    title: "Alfaiataria descontraída",
    href: "/loja?categoria=calcas-saias",
    image: unsplash("1576566588028-4147f3842f27", 1200),
    offset: "",
  },
];

export function Lookbook() {
  return (
    <section className="container-kira py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Editorial"
          title="Lookbook"
          description="Combinações pensadas para inspirar o seu próximo look Kira."
          align="center"
          className="mb-12"
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
        {looks.map((look, i) => (
          <Reveal key={look.label} delay={i * 0.08} className={look.offset}>
            <Link href={look.href} className="group block">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-muted">
                <Image
                  src={look.image}
                  alt={look.title}
                  fill
                  sizes="(min-width: 640px) 32vw, 90vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wide backdrop-blur">
                  {look.label}
                </span>
              </div>
              <p className="mt-3 font-heading text-lg">{look.title}</p>
              <span className="text-sm text-muted-foreground underline-offset-4 group-hover:underline">
                Ver peças
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
