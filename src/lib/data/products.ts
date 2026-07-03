import { unsplash } from "@/lib/images";
import type { Product } from "@/lib/types";

const SIZES = ["XS", "S", "M", "L", "XL"];

export const products: Product[] = [
  // Vestidos
  {
    slug: "vestido-comporta",
    name: "Vestido Comporta",
    category: "vestidos",
    price: 89,
    color: "Areia",
    sizes: SIZES,
    image: unsplash("1521572163474-6864f9cf17ab"),
    gallery: [
      unsplash("1521572163474-6864f9cf17ab"),
      unsplash("1594633312681-425c7b97ccd1"),
    ],
    description:
      "Um vestido midi em linho puro, pensado para dias longos junto ao mar. Corte envolvente, caimento solto e um decote em V que alonga a silhueta.",
    details: [
      "100% linho de origem europeia",
      "Fecho em botões frontais",
      "Bolsos laterais",
      "Produzido em Portugal",
    ],
    care: "Lavagem à mão ou ciclo delicado a 30°C. Não usar máquina de secar.",
    isBestseller: true,
  },
  {
    slug: "vestido-sintra",
    name: "Vestido Sintra",
    category: "vestidos",
    price: 95,
    color: "Verde Musgo",
    sizes: SIZES,
    image: unsplash("1490481651871-ab68de25d43d"),
    gallery: [
      unsplash("1490481651871-ab68de25d43d"),
      unsplash("1550246140-29f40b909e5a"),
    ],
    description:
      "Vestido slip em cetim fluido, inspirado na leveza da serra. Alças reguláveis e um caimento que acompanha o corpo sem apertar.",
    details: [
      "Cetim de viscose com toque acetinado",
      "Alças reguláveis",
      "Forro interior incluído",
    ],
    care: "Lavagem delicada a 30°C, de preferência em saco de rede.",
    isNew: true,
  },
  {
    slug: "vestido-arrabida",
    name: "Vestido Arrábida",
    category: "vestidos",
    price: 82,
    color: "Branco Cru",
    sizes: SIZES,
    image: unsplash("1594633312681-425c7b97ccd1"),
    gallery: [
      unsplash("1594633312681-425c7b97ccd1"),
      unsplash("1521572163474-6864f9cf17ab"),
    ],
    description:
      "Vestido-camisa em algodão encorpado, com cinto amovível para marcar a cintura. Versátil o suficiente para o escritório ou um jantar de verão.",
    details: [
      "100% algodão",
      "Cinto amovível incluído",
      "Botões de madrepérola",
    ],
    care: "Lavagem à máquina a 30°C, do avesso.",
  },

  // Casacos & Blazers
  {
    slug: "casaco-aveiro",
    name: "Casaco Aveiro",
    category: "casacos-blazers",
    price: 189,
    color: "Camel",
    sizes: SIZES,
    image: unsplash("1445205170230-053b83016050"),
    gallery: [
      unsplash("1445205170230-053b83016050"),
      unsplash("1487222477894-8943e31ef7b2"),
    ],
    description:
      "Um sobretudo em lã com um caimento arquitetónico. Peça central de inverno, construída para durar muitos invernos além deste.",
    details: [
      "80% lã, 20% poliéster reciclado",
      "Forro interior em viscose",
      "Botões duplos revestidos a couro",
    ],
    care: "Limpeza a seco recomendada.",
    isBestseller: true,
  },
  {
    slug: "blazer-tomar",
    name: "Blazer Tomar",
    category: "casacos-blazers",
    price: 145,
    color: "Grafite",
    sizes: SIZES,
    image: unsplash("1509631179647-0177331693ae"),
    gallery: [
      unsplash("1509631179647-0177331693ae"),
      unsplash("1445205170230-053b83016050"),
    ],
    description:
      "Blazer em linho e lã com ombros estruturados e corte reto. Fica bem sozinho ou por cima de uma camisola fina.",
    details: [
      "60% linho, 40% lã",
      "Forro parcial",
      "Um botão frontal",
    ],
    care: "Limpeza a seco recomendada.",
    isNew: true,
  },
  {
    slug: "trench-peniche",
    name: "Trench Peniche",
    category: "casacos-blazers",
    price: 165,
    color: "Bege",
    sizes: SIZES,
    image: unsplash("1487222477894-8943e31ef7b2"),
    gallery: [
      unsplash("1487222477894-8943e31ef7b2"),
      unsplash("1509631179647-0177331693ae"),
    ],
    description:
      "Gabardine impermeável com o corte clássico do trench, atualizado com um caimento mais solto e cinto ajustável.",
    details: [
      "100% algodão gabardine",
      "Tratamento hidro-repelente",
      "Cinto e presilhas ajustáveis",
    ],
    care: "Limpeza a seco. Não usar lixívia.",
  },

  // Malhas & Camisolas
  {
    slug: "camisola-geres",
    name: "Camisola Gerês",
    category: "malhas",
    price: 75,
    color: "Cru",
    sizes: SIZES,
    image: unsplash("1441984904996-e0b6ba687e04"),
    gallery: [
      unsplash("1441984904996-e0b6ba687e04"),
      unsplash("1516762689617-e1cffcef479d"),
    ],
    description:
      "Malha grossa em lã, tricotada com uma textura densa que aquece sem pesar. Inspirada nas camadas da serra do Gerês.",
    details: [
      "70% lã, 30% acrílico reciclado",
      "Gola redonda canelada",
      "Caimento oversized",
    ],
    care: "Lavagem à mão a 30°C. Secar na horizontal.",
    isBestseller: true,
  },
  {
    slug: "camisola-estrela",
    name: "Camisola Estrela",
    category: "malhas",
    price: 68,
    color: "Antracite",
    sizes: SIZES,
    image: unsplash("1516762689617-e1cffcef479d"),
    gallery: [
      unsplash("1516762689617-e1cffcef479d"),
      unsplash("1441984904996-e0b6ba687e04"),
    ],
    description:
      "Camisola de gola alta em lã merino extrafina. Leve, macia junto à pele e perfeita para sobrepor camadas.",
    details: [
      "100% lã merino",
      "Gola alta dobrável",
      "Acabamento fino sem costuras laterais",
    ],
    care: "Lavagem delicada a 30°C.",
    isNew: true,
  },
  {
    slug: "cardigan-marvao",
    name: "Cardigan Marvão",
    category: "malhas",
    price: 89,
    color: "Terracota",
    sizes: SIZES,
    image: unsplash("1524758631624-e2822e304c36"),
    gallery: [
      unsplash("1524758631624-e2822e304c36"),
      unsplash("1441984904996-e0b6ba687e04"),
    ],
    description:
      "Cardigan longo e aberto, ideal para vestir por cima de tudo. Bolsos profundos e botões em madeira natural.",
    details: [
      "55% algodão, 45% lã",
      "Bolsos frontais",
      "Botões em madeira",
    ],
    care: "Lavagem à mão a 30°C.",
  },

  // Calças & Saias
  {
    slug: "calcas-nazare",
    name: "Calças Nazaré",
    category: "calcas-saias",
    price: 79,
    color: "Bege",
    sizes: SIZES,
    image: unsplash("1483985988355-763728e1935b"),
    gallery: [
      unsplash("1483985988355-763728e1935b"),
      unsplash("1503341504253-dff4815485f1"),
    ],
    description:
      "Calças de perna larga em algodão encorpado, com pregas frontais e cintura alta. Confortáveis como um pijama, elegantes como alfaiataria.",
    details: [
      "98% algodão, 2% elastano",
      "Cintura alta com passadores",
      "Perna larga fluida",
    ],
    care: "Lavagem à máquina a 30°C.",
    isBestseller: true,
  },
  {
    slug: "saia-obidos",
    name: "Saia Óbidos",
    category: "calcas-saias",
    price: 72,
    color: "Vinho",
    sizes: SIZES,
    image: unsplash("1552374196-c4e7ffc6e126"),
    gallery: [
      unsplash("1552374196-c4e7ffc6e126"),
      unsplash("1483985988355-763728e1935b"),
    ],
    description:
      "Saia midi plissada em tecido fluido, com movimento a cada passo. Um clássico intemporal reinventado numa paleta atual.",
    details: [
      "100% poliéster reciclado",
      "Plissado permanente",
      "Elástico discreto na cintura",
    ],
    care: "Lavagem delicada a 30°C. Não torcer.",
    isNew: true,
  },
  {
    slug: "calcas-alqueva",
    name: "Calças Alqueva",
    category: "calcas-saias",
    price: 84,
    color: "Preto",
    sizes: SIZES,
    image: unsplash("1503341504253-dff4815485f1"),
    gallery: [
      unsplash("1503341504253-dff4815485f1"),
      unsplash("1483985988355-763728e1935b"),
    ],
    description:
      "Calças direitas de alfaiataria, com vinco marcado e caimento impecável. A base perfeita para qualquer combinação de escritório.",
    details: [
      "70% lã, 30% viscose",
      "Fecho de correr lateral",
      "Vinco frontal permanente",
    ],
    care: "Limpeza a seco recomendada.",
  },
  {
    slug: "saia-monsanto",
    name: "Saia Monsanto",
    category: "calcas-saias",
    price: 69,
    color: "Azul Ganga",
    sizes: SIZES,
    image: unsplash("1611312449408-fcece27cdbb7"),
    gallery: [
      unsplash("1611312449408-fcece27cdbb7"),
      unsplash("1552374196-c4e7ffc6e126"),
    ],
    description:
      "Saia midi em ganga rija, com fenda frontal e botões funcionais. Descontraída, resistente e cheia de carácter.",
    details: [
      "100% algodão ganga",
      "Fenda frontal",
      "Botões metálicos funcionais",
    ],
    care: "Lavagem à máquina a 30°C, do avesso.",
  },

  // Acessórios
  {
    slug: "cinto-evora",
    name: "Cinto Évora",
    category: "acessorios",
    price: 39,
    color: "Castanho",
    sizes: ["Único"],
    image: unsplash("1618244972963-dbee1a7edc95"),
    gallery: [
      unsplash("1618244972963-dbee1a7edc95"),
      unsplash("1529139574466-a303027c1d8b"),
    ],
    description:
      "Cinto em pele curtida naturalmente, com fivela em metal escovado. Envelhece bem e ganha carácter com o uso.",
    details: [
      "100% pele curtida vegetalmente",
      "Fivela em metal escovado",
      "Feito à mão em Portugal",
    ],
    care: "Limpar com pano seco. Evitar contacto prolongado com água.",
  },
  {
    slug: "mala-douro",
    name: "Mala Douro",
    category: "acessorios",
    price: 129,
    color: "Preto",
    sizes: ["Único"],
    image: unsplash("1529139574466-a303027c1d8b"),
    gallery: [
      unsplash("1529139574466-a303027c1d8b"),
      unsplash("1618244972963-dbee1a7edc95"),
    ],
    description:
      "Tote bag em pele macia, espaçosa o suficiente para o dia a dia. Alças reforçadas e um bolso interior com fecho.",
    details: [
      "100% pele",
      "Bolso interior com fecho",
      "Alças reforçadas de mão e ombro",
    ],
    care: "Limpar com pano ligeiramente húmido. Guardar longe da luz direta.",
    isBestseller: true,
  },
  {
    slug: "lenco-alentejo",
    name: "Lenço Alentejo",
    category: "acessorios",
    price: 45,
    color: "Terracota",
    sizes: ["Único"],
    image: unsplash("1434389677669-e08b4cac3105"),
    gallery: [
      unsplash("1434389677669-e08b4cac3105"),
      unsplash("1529139574466-a303027c1d8b"),
    ],
    description:
      "Lenço em seda pura com estampado exclusivo Kira, inspirado nas paisagens do Alentejo. Versátil ao pescoço, na mala ou no cabelo.",
    details: [
      "100% seda",
      "Estampado exclusivo Kira",
      "90 x 90 cm",
    ],
    care: "Limpeza a seco recomendada.",
    isNew: true,
  },
];
