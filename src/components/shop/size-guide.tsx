import { Ruler } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const chart = [
  { size: "XS", pt: "34", bust: "78-81", waist: "60-63" },
  { size: "S", pt: "36", bust: "82-85", waist: "64-67" },
  { size: "M", pt: "38", bust: "86-90", waist: "68-72" },
  { size: "L", pt: "40", bust: "91-95", waist: "73-77" },
  { size: "XL", pt: "42", bust: "96-100", waist: "78-82" },
];

export function SizeGuide() {
  return (
    <Popover>
      <PopoverTrigger className="flex items-center gap-1 text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">
        <Ruler className="size-3.5" />
        Guia de tamanhos
      </PopoverTrigger>
      <PopoverContent align="end" className="w-72">
        <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Medidas em centímetros
        </p>
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="py-1.5 font-medium">Kira</th>
              <th className="py-1.5 font-medium">PT</th>
              <th className="py-1.5 font-medium">Peito</th>
              <th className="py-1.5 font-medium">Cintura</th>
            </tr>
          </thead>
          <tbody>
            {chart.map((row) => (
              <tr key={row.size} className="border-b border-border last:border-0">
                <td className="py-1.5 font-medium">{row.size}</td>
                <td className="py-1.5">{row.pt}</td>
                <td className="py-1.5">{row.bust}</td>
                <td className="py-1.5">{row.waist}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </PopoverContent>
    </Popover>
  );
}
