import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Termos & Condições",
};

export default function TermosPage() {
  return (
    <LegalPage
      title="Termos & Condições"
      updatedAt="1 de janeiro de 2026"
      sections={[
        {
          heading: "1. Sobre estes termos",
          body: [
            "Estes Termos & Condições regulam a utilização do website da Kira e a compra de produtos através da nossa loja online. Ao navegar ou efetuar uma encomenda, aceita os termos aqui descritos.",
          ],
        },
        {
          heading: "2. Encomendas e pagamento",
          body: [
            "Todos os preços apresentados estão em euros (€) e incluem IVA à taxa legal em vigor. A Kira reserva-se o direito de recusar ou cancelar qualquer encomenda em caso de erro de preço, indisponibilidade de stock ou suspeita de fraude.",
          ],
        },
        {
          heading: "3. Envios",
          body: [
            "O envio é gratuito em encomendas acima de 75€. Para encomendas de valor inferior, é aplicada uma taxa de envio fixa. Os prazos de entrega estimados são apresentados no processo de checkout e podem variar consoante o destino.",
          ],
        },
        {
          heading: "4. Trocas e devoluções",
          body: [
            "Dispõe de 30 dias após a receção da encomenda para solicitar uma troca ou devolução, desde que as peças se encontrem em bom estado, com as etiquetas originais. O reembolso é processado através do método de pagamento original.",
          ],
        },
        {
          heading: "5. Propriedade intelectual",
          body: [
            "Todo o conteúdo deste website — incluindo texto, imagens, logótipos e design — é propriedade da Kira e não pode ser reproduzido sem autorização prévia.",
          ],
        },
        {
          heading: "6. Contacto",
          body: [
            "Para qualquer questão relacionada com estes termos, contacte-nos através de ola@kira.pt.",
          ],
        },
      ]}
    />
  );
}
