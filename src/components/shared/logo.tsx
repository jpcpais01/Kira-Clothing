import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "font-heading text-2xl font-medium italic tracking-tight text-foreground",
        className
      )}
    >
      Kira
    </Link>
  );
}
