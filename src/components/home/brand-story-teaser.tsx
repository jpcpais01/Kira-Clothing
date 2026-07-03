import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { unsplash } from "@/lib/images";
import { Reveal } from "@/components/shared/reveal";

export function BrandStoryTeaser() {
  return (
    <section className="bg-secondary/50 py-16 lg:py-24">
      <div className="container-kira grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
            A nossa história
          </span>
          <h2 className="mt-3 max-w-md text-balance font-heading text-3xl font-medium leading-[1.1] sm:text-4xl">
            Feita por gente que gosta do que faz.
          </h2>
          <p className="mt-5 max-w-md text-balance leading-relaxed text-muted-foreground">
            A Kira nasceu da vontade de vestir com menos pressa. Trabalhamos
            com pequenos ateliers portugueses, escolhemos tecidos que
            envelhecem bem e desenhamos peças para serem usadas — e reusadas
            — durante muitas estações.
          </p>
          <Button
            size="lg"
            variant="outline"
            className="mt-7"
            nativeButton={false}
            render={<Link href="/sobre" />}
          >
            Conhecer a nossa história
          </Button>
        </Reveal>

        <Reveal delay={0.1} className="order-1 lg:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-muted sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image
              src={unsplash("1554568218-0f1715e72254", 1400)}
              alt="Atelier Kira onde as peças são pensadas e cortadas"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
