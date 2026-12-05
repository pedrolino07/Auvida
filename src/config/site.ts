// ARQUIVO CENTRAL DE CONFIGURAÇÃO DA MARCA.
// Valores padrão do site. Depois do lançamento, o painel /admin sobrescreve estes valores.
export const siteConfig = {
  name: "Auvida",
  tagline: "Eles não precisam de muito. Precisam de uma chance.",
  description:
    "Por trás de cada olhar existe uma história. Sua contribuição pode ajudar a transformar abandono em cuidado.",
  region: "Mato Grosso do Sul, Brasil",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  contactEmail: "", // preencher: veja docs/PREENCHIMENTO_DO_PROPRIETARIO.md
  whatsapp: "",
  social: { instagram: "", facebook: "" },
  legal: { cnpj: "", razaoSocial: "", endereco: "" }, // NÃO invente: preencher só com dados reais
  heroImage: "", // caminho de uma foto em /public/images (ex.: "/images/hero.jpg"). Vazio = fundo de cores.
  donation: { enabled: false, // mude para true só quando a gateway estiver ligada e validada (ETAPA 6/7)
    suggestedAmountsCents: [500, 1000, 2000, 5000, 10000], minAmountCents: 500 },
  colors: { terracota: "#C8553D", ambar: "#F2A541", creme: "#FFF6EC", marrom: "#3B2A24", salvia: "#6B8F71" },
} as const;
