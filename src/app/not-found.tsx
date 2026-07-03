import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-kira flex flex-col items-center gap-4 py-32 text-center">
      <span className="font-heading text-7xl italic text-primary">404</span>
      <h1 className="font-heading text-2xl font-medium">Página não encontrada</h1>
      <p className="max-w-sm text-muted-foreground">
        A página que procura pode ter sido movida ou já não existe. Que tal
        explorar a nossa coleção?
      </p>
      <Button
        size="lg"
        className="mt-2 h-11 px-7"
        nativeButton={false}
        render={<Link href="/loja" />}
      >
        Ver coleção
      </Button>
    </div>
  );
}
