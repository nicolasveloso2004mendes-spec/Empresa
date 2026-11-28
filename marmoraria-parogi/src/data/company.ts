/**
 * Dados comerciais da Marmoraria Parogi.
 *
 * Cada campo carrega o nível de verificação:
 *  - "confirmado-fonte": encontrado em mais de uma fonte pública (diretórios, Facebook oficial).
 *  - "a-validar":       aparece em uma única fonte ou está desatualizado. Validar com a empresa.
 *
 * Detalhes da pesquisa em src/data/image-audit.md (seção "Pesquisa de dados").
 */

export type Verification = "confirmado-fonte" | "a-validar";

/**
 * Modo prévia: enquanto for `true`, o site
 *  - mostra itens ainda não validados pela empresa (com marcação discreta),
 *  - exibe etiquetas nos espaços reservados para fotos reais,
 *  - fica com `noindex` para não ser indexado pelo Google.
 * Depois da validação com a Parogi, troque para `false`.
 */
export const PREVIEW_MODE = true;

export const company = {
  name: "Marmoraria Parogi",
  shortName: "Parogi",
  segment: "Mármores, granitos e soluções em pedras naturais",
  address: {
    street: "Rua Alexandre Marion, 610",
    district: "Vila Doze de Setembro I",
    city: "Jaguariúna",
    state: "SP",
    postalCode: "13820-000",
    country: "BR",
    verification: "confirmado-fonte" as Verification,
  },
  phone: {
    display: "(19) 3837-2401",
    href: "tel:+551938372401",
    verification: "confirmado-fonte" as Verification,
  },
  whatsapp: {
    display: "(19) 97413-5019",
    number: "5519974135019",
    verification: "confirmado-fonte" as Verification,
  },
  email: {
    display: "contato@parogi.com.br",
    href: "mailto:contato@parogi.com.br",
    verification: "a-validar" as Verification,
  },
  instagram: {
    handle: "@marmorariaparogi",
    href: "https://www.instagram.com/marmorariaparogi/",
  },
  facebook: {
    href: "https://www.facebook.com/marmorariaparogi/",
  },
  googleProfile: "https://share.google/ZYhibyk3dxdMwpQwg",
  mapsSearch:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Marmoraria Parogi, Rua Alexandre Marion 610, Jaguariúna - SP"),
  /** Diretório antigo (dado com ~6 anos). Validar antes de publicar. */
  hours: {
    items: [
      { days: "Segunda a sexta", time: "7h30 às 18h" },
      { days: "Sábado", time: "8h às 12h" },
    ],
    schema: ["Mo-Fr 07:30-18:00", "Sa 08:00-12:00"],
    verification: "a-validar" as Verification,
  },
  /** Região de atendimento ainda não confirmada pela empresa. */
  serviceArea: {
    text: "Jaguariúna e região",
    verification: "a-validar" as Verification,
  },
  /** Avaliações do Google: não foi possível verificar nota nem quantidade. */
  googleRating: null as null | { value: number; count: number; checkedAt: string },
  siteUrl: "https://marmoraria-parogi.vercel.app",
} as const;

export const nicotech = {
  name: "NicoTech",
  href: "https://nico-tech.vercel.app/",
};

/** Mostra um item a validar somente no modo prévia. */
export function isVisible(v: Verification) {
  return v === "confirmado-fonte" || PREVIEW_MODE;
}
