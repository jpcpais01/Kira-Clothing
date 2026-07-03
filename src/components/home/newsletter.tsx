"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/shared/reveal";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  return (
    <section className="bg-ink py-16 text-cream lg:py-24">
      <div className="container-kira flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center">
          <Mail className="size-7 text-clay-light" strokeWidth={1.4} />
          <h2 className="mt-4 max-w-md text-balance font-heading text-3xl font-medium leading-[1.1] sm:text-4xl">
            Junte-se à comunidade Kira
          </h2>
          <p className="mt-4 max-w-sm text-balance text-cream/75">
            Receba 10% de desconto na primeira compra e seja a primeira a saber
            de novas coleções.
          </p>

          {submitted ? (
            <p className="mt-7 flex items-center gap-2 rounded-full bg-cream/10 px-5 py-3 text-sm">
              <Check className="size-4 text-clay-light" />
              Obrigado! Verifique o seu email para o código de desconto.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex w-full max-w-sm flex-col gap-2.5 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="o.seu@email.com"
                className="h-11 w-full rounded-full border border-cream/25 bg-cream/5 px-4 text-sm text-cream placeholder:text-cream/50 outline-none focus:border-cream/60"
              />
              <Button type="submit" size="lg" className="h-11 shrink-0 px-6">
                Subscrever
              </Button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
