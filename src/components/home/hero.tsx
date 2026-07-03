import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { unsplash } from "@/lib/images";

export function Hero() {
  return (
    <section className="relative flex h-[92vh] min-h-[560px] w-full items-end overflow-hidden sm:h-[88vh]">
      <Image
        src={unsplash("1550246140-29f40b909e5a", 1800)}
        alt="Modelo a vestir uma peça Kira em tecido fluido"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/10" />

      <div className="container-kira relative z-10 flex flex-col gap-6 pb-16 pt-24 sm:pb-20 lg:pb-24">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-cream/80">
          Coleção Primavera / Verão
        </span>
        <h1 className="max-w-2xl text-balance font-heading text-4xl font-medium leading-[1.05] text-cream sm:text-6xl lg:text-7xl">
          Vestir com intenção, todos os dias.
        </h1>
        <p className="max-w-md text-balance text-cream/85 sm:text-lg">
          Peças atemporais, feitas com materiais nobres e um cuidado que se
          sente em cada costura.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Button
            size="lg"
            className="h-11 px-6"
            nativeButton={false}
            render={<Link href="/loja" />}
          >
            Ver coleção
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 border-cream/40 bg-transparent px-6 text-cream hover:bg-cream/10 hover:text-cream"
            nativeButton={false}
            render={<Link href="/sobre" />}
          >
            Conhecer a Kira
          </Button>
        </div>
      </div>
    </section>
  );
}
