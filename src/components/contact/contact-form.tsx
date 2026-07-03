"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-secondary/40 px-6 py-16 text-center">
        <span className="flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-5" />
        </span>
        <p className="font-heading text-xl">Mensagem enviada</p>
        <p className="max-w-xs text-sm text-muted-foreground">
          Obrigado pelo contacto. A nossa equipa responde-lhe em até 24 horas
          úteis.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="nome">Nome</Label>
          <Input id="nome" name="nome" required placeholder="O seu nome" />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" required placeholder="o.seu@email.com" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="assunto">Assunto</Label>
        <Input id="assunto" name="assunto" required placeholder="Sobre o que quer falar?" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="mensagem">Mensagem</Label>
        <Textarea
          id="mensagem"
          name="mensagem"
          required
          rows={5}
          placeholder="Escreva aqui a sua mensagem..."
        />
      </div>
      <Button type="submit" size="lg" className="h-11 self-start px-7">
        Enviar mensagem
      </Button>
    </form>
  );
}
