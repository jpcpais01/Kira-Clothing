import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Leaf, Hammer, Clock, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { unsplash } from "@/lib/images";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a história da Kira: uma marca portuguesa de moda contemporânea feita com cuidado, materiais de qualidade e um olhar atento ao detalhe.",
};

const values = [
  {
    icon: Hammer,
    title: "Feitura cuidada",
    description:
      "Trabalhamos com pequenos ateliers em Portugal, onde cada peça passa por várias mãos antes de chegar até si.",
  },
  {
    icon: Leaf,
    title: "Materiais conscientes",
    description:
      "Priorizamos fibras naturais e recicladas, escolhidas pela durabilidade e pelo impacto reduzido.",
  },
  {
    icon: Clock,
    title: "Feito para durar",
    description:
      "Desenhamos formas atemporais, pensadas para atravessar estações — não apenas uma.",
  },
  {
    icon: Heart,
    title: "Cuidado em cada detalhe",
    description:
      "Da escolha dos botões à embalagem em que a sua encomenda chega — nada é deixado ao acaso.",
  },
];

const stats = [
  { value: "2018", label: "O ano em que começámos" },
  { value: "12", label: "Ateliers parceiros em Portugal" },
  { value: "40mil+", label: "Peças já vestidas" },
];

export default function SobrePage() {
  return (
    <div>
      <section className="relative flex h-[70vh] min-h-[420px] w-full items-end overflow-hidden">
        <Image
          src={unsplash("1591047139829-d91aecb6caea", 1800)}
          alt="Atelier onde as peças Kira são desenhadas"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/15 to-ink/10" />
        <div className="container-kira relative z-10 pb-14 pt-24">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-cream/80">
            A nossa história
          </span>
          <h1 className="mt-3 max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.05] text-cream sm:text-6xl">
            Roupa feita com tempo, para ser usada sem pressa.
          </h1>
        </div>
      </section>

      <section className="container-kira py-16 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-balance font-heading text-2xl leading-snug sm:text-3xl">
              A Kira nasceu em Lisboa, em 2018, de uma pergunta simples: porque
              é que vestir bem havia de significar comprar mais?
            </p>
            <div className="mt-6 flex flex-col gap-4 leading-relaxed text-muted-foreground">
              <p>
                Começámos com uma pequena coleção de camisolas em lã portuguesa
                e a ideia de que qualidade e simplicidade não são opostos.
                Desde então, cada coleção é desenhada com o mesmo princípio:
                menos peças, feitas melhor.
              </p>
              <p>
                Hoje trabalhamos lado a lado com ateliers familiares no Norte
                de Portugal, onde décadas de experiência em tecelagem e
                costura se encontram com um desenho atual. É essa combinação —
                tradição e presente — que dá à Kira o seu carácter.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-muted">
              <Image
                src={unsplash("1490114538077-0a7f8cb49891", 1400)}
                alt="Detalhe de tecido e costura de uma peça Kira"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50 py-14">
        <div className="container-kira grid grid-cols-1 gap-8 text-center sm:grid-cols-3">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <p className="font-heading text-4xl font-medium text-primary sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-kira py-16 lg:py-24">
        <Reveal>
          <SectionHeading
            eyebrow="Os nossos valores"
            title="O que nos guia todos os dias"
            align="center"
            className="mb-12"
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, description }, i) => (
            <Reveal
              key={title}
              delay={i * 0.06}
              className="flex flex-col gap-3 rounded-2xl border border-border p-6"
            >
              <Icon className="size-6 text-primary" strokeWidth={1.4} />
              <p className="font-heading text-lg">{title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-center text-cream lg:py-20">
        <Reveal className="container-kira flex flex-col items-center">
          <h2 className="max-w-lg text-balance font-heading text-3xl font-medium leading-[1.1] sm:text-4xl">
            Vista uma peça pensada para ficar consigo
          </h2>
          <Button
            size="lg"
            className="mt-7 h-11 px-7"
            nativeButton={false}
            render={<Link href="/loja" />}
          >
            Ver coleção
          </Button>
        </Reveal>
      </section>
    </div>
  );
}
