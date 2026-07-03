import type { Metadata } from "next";
import Image from "next/image";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { unsplash } from "@/lib/images";
import { ContactForm } from "@/components/contact/contact-form";
import { InstagramIcon, FacebookIcon } from "@/components/shared/social-icons";
import { Reveal } from "@/components/shared/reveal";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Entre em contacto com a equipa Kira — estamos aqui para ajudar.",
};

const info = [
  { icon: Mail, label: "ola@kira.pt", href: "mailto:ola@kira.pt" },
  { icon: Phone, label: "+351 21 000 0000", href: "tel:+351210000000" },
  { icon: MapPin, label: "Rua das Flores 22, Lisboa" },
  { icon: Clock, label: "Seg. – Sex., 9h às 18h" },
];

export default function ContactoPage() {
  return (
    <div className="container-kira py-14 lg:py-20">
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="flex flex-col gap-8">
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.18em] text-primary">
              Contacto
            </span>
            <h1 className="mt-3 max-w-md text-balance font-heading text-3xl font-medium leading-[1.1] sm:text-4xl">
              Estamos aqui para ajudar
            </h1>
            <p className="mt-4 max-w-sm text-muted-foreground">
              Dúvidas sobre uma encomenda, trocas ou apenas quer dizer olá?
              Escreva-nos — respondemos com todo o gosto.
            </p>
          </div>

          <ul className="flex flex-col gap-4">
            {info.map(({ icon: Icon, label, href }) => (
              <li key={label} className="flex items-center gap-3 text-sm">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <Icon className="size-4" strokeWidth={1.5} />
                </span>
                {href ? (
                  <a href={href} className="hover:text-primary">
                    {label}
                  </a>
                ) : (
                  <span>{label}</span>
                )}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Kira no Instagram"
              className="flex size-9 items-center justify-center rounded-full border border-border hover:bg-secondary"
            >
              <InstagramIcon className="size-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Kira no Facebook"
              className="flex size-9 items-center justify-center rounded-full border border-border hover:bg-secondary"
            >
              <FacebookIcon className="size-4" />
            </a>
          </div>

          <div className="relative hidden aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted sm:block">
            <Image
              src={unsplash("1560243563-062bfc001d68", 1200)}
              alt="Espaço Kira em Lisboa"
              fill
              sizes="45vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="rounded-3xl border border-border p-6 sm:p-8">
          <ContactForm />
        </Reveal>
      </div>
    </div>
  );
}
