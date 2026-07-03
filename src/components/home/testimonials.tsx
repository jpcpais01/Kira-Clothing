import { Star } from "lucide-react";
import { testimonials } from "@/lib/data/testimonials";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Testimonials() {
  return (
    <section className="container-kira py-16 lg:py-24">
      <Reveal>
        <SectionHeading
          eyebrow="Quem já vestiu"
          title="O que dizem as nossas clientes"
          align="center"
          className="mb-12"
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, i) => (
          <Reveal
            key={t.name}
            delay={i * 0.06}
            className={cn(
              "flex flex-col gap-4 rounded-2xl border border-border bg-card p-6",
              i % 2 === 1 && "sm:mt-6"
            )}
          >
            <div className="flex gap-0.5 text-primary">
              {Array.from({ length: 5 }).map((_, star) => (
                <Star
                  key={star}
                  className={cn(
                    "size-3.5",
                    star < t.rating ? "fill-primary" : "fill-transparent text-border"
                  )}
                />
              ))}
            </div>
            <p className="text-balance text-sm leading-relaxed text-foreground/90">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-auto flex items-center gap-3 pt-2">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-medium text-secondary-foreground">
                {initials(t.name)}
              </div>
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
