import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade",
};

export default function PrivacidadePage() {
  return (
    <LegalPage
      title="Política de Privacidade"
      updatedAt="1 de janeiro de 2026"
      sections={[
        {
          heading: "1. Dados que recolhemos",
          body: [
            "Recolhemos os dados que nos fornece diretamente — como nome, email, morada e dados de encomenda — para processar as suas compras e comunicar consigo. Podemos também recolher dados de navegação de forma anónima para melhorar a experiência no website.",
          ],
        },
        {
          heading: "2. Como utilizamos os seus dados",
          body: [
            "Os dados são utilizados exclusivamente para processar encomendas, prestar apoio ao cliente e, com o seu consentimento, enviar comunicações de marketing como a nossa newsletter. Nunca vendemos os seus dados a terceiros.",
          ],
        },
        {
          heading: "3. Partilha de dados",
          body: [
            "Partilhamos dados apenas com parceiros essenciais ao funcionamento do serviço, como transportadoras e processadores de pagamento, sempre no estrito cumprimento do Regulamento Geral de Proteção de Dados (RGPD).",
          ],
        },
        {
          heading: "4. Os seus direitos",
          body: [
            "Tem o direito de aceder, retificar, apagar ou solicitar a portabilidade dos seus dados pessoais a qualquer momento. Para exercer estes direitos, contacte-nos através de ola@kira.pt.",
          ],
        },
        {
          heading: "5. Cookies",
          body: [
            "Utilizamos cookies essenciais ao funcionamento do website, como as que mantêm o seu carrinho de compras. Pode gerir as preferências de cookies nas definições do seu navegador.",
          ],
        },
      ]}
    />
  );
}
