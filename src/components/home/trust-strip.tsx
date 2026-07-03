import { Truck, RotateCcw, ShieldCheck, Award } from "lucide-react";

const items = [
  {
    icon: Truck,
    title: "Envio rápido",
    description: "Grátis acima de 75€",
  },
  {
    icon: RotateCcw,
    title: "Trocas fáceis",
    description: "30 dias para devolver",
  },
  {
    icon: ShieldCheck,
    title: "Pagamento seguro",
    description: "Encriptação de ponta a ponta",
  },
  {
    icon: Award,
    title: "Qualidade garantida",
    description: "Materiais selecionados",
  },
];

export function TrustStrip() {
  return (
    <section className="border-b border-border bg-background">
      <div className="container-kira grid grid-cols-2 gap-y-8 py-10 sm:grid-cols-4 sm:gap-6 lg:py-12">
        {items.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex items-center gap-3">
            <Icon className="size-6 shrink-0 text-primary" strokeWidth={1.4} />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-muted-foreground">{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
