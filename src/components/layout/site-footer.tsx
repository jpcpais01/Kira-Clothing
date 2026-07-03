import Link from "next/link";
import { Mail, MapPin, CreditCard } from "lucide-react";
import { categories } from "@/lib/data/categories";
import { InstagramIcon, FacebookIcon } from "@/components/shared/social-icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-secondary/60">
      <div className="container-kira grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8 lg:py-16">
        <div className="col-span-2 flex flex-col gap-4 lg:col-span-2 lg:pr-8">
          <Link href="/" className="font-heading text-2xl font-medium italic">
            Kira
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Moda contemporânea feita com cuidado — materiais de qualidade,
            atenção ao detalhe e peças pensadas para durar mais do que uma
            estação.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Kira no Instagram"
              className="flex size-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-background"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Kira no Facebook"
              className="flex size-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-background"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>
        </div>

        <div>
          <p className="mb-4 font-heading text-sm font-medium">Categorias</p>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link
                  href={`/loja?categoria=${category.slug}`}
                  className="transition-colors hover:text-foreground"
                >
                  {category.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-4 font-heading text-sm font-medium">A Marca</p>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li>
              <Link href="/sobre" className="transition-colors hover:text-foreground">
                Sobre a Kira
              </Link>
            </li>
            <li>
              <Link href="/contacto" className="transition-colors hover:text-foreground">
                Contacto
              </Link>
            </li>
            <li>
              <Link href="/loja" className="transition-colors hover:text-foreground">
                Loja completa
              </Link>
            </li>
            <li>
              <Link
                href="/loja?filtro=novidades"
                className="transition-colors hover:text-foreground"
              >
                Novidades
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-4 font-heading text-sm font-medium">Apoio ao Cliente</p>
          <ul className="flex flex-col gap-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-3.5 shrink-0" />
              <a href="mailto:ola@kira.pt" className="transition-colors hover:text-foreground">
                ola@kira.pt
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-3.5 shrink-0" />
              <span>Rua das Flores 22, Lisboa</span>
            </li>
            <li>
              <Link href="/contacto" className="transition-colors hover:text-foreground">
                Envios & devoluções
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container-kira flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Kira. Todos os direitos reservados.</p>
          <div className="flex items-center gap-1.5 text-muted-foreground/80">
            <CreditCard className="size-3.5" strokeWidth={1.5} />
            <span>Visa · Mastercard · MB WAY · PayPal</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/termos" className="transition-colors hover:text-foreground">
              Termos & Condições
            </Link>
            <Link href="/privacidade" className="transition-colors hover:text-foreground">
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
