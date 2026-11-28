import type { Verification } from "./company";
import type { MediaItem } from "./media";

export type Material = {
  id: string;
  name: string;
  /** Linha editorial curta. Sem propriedades técnicas não confirmadas. */
  lead: string;
  description: string;
  applications: string[];
  image: MediaItem;
  verification: Verification;
};

/**
 * Categorias de material. "Mármores" e "Granitos" estão no próprio nome
 * registrado da empresa (Parogi Comércio de Mármores e Granitos) e na descrição
 * dos diretórios. As demais dependem da confirmação da Parogi.
 *
 * Não identifique uma pedra pelo nome comercial (ex.: "Branco Siena")
 * sem a confirmação da empresa.
 */
export const materials: Material[] = [
  {
    id: "marmores",
    name: "Mármores",
    lead: "Veios que desenham o ambiente.",
    description:
      "Cada chapa tem um desenho próprio. Escolher o mármore é escolher qual trecho da pedra vai estar na sua bancada, no seu lavatório ou na sua parede.",
    applications: ["Banheiros e lavatórios", "Revestimentos", "Peças de destaque"],
    image: { alt: "Textura de mármore", ratio: 3 / 2, tone: "light" },
    verification: "confirmado-fonte",
  },
  {
    id: "granitos",
    name: "Granitos",
    lead: "A presença mineral do uso diário.",
    description:
      "Granitos são a escolha recorrente de quem cozinha todos os dias. Cores e granulações variam de chapa para chapa, por isso a escolha é feita vendo a pedra.",
    applications: ["Cozinhas e bancadas", "Áreas gourmet", "Soleiras e peitoris"],
    image: { alt: "Textura de granito", ratio: 3 / 2, tone: "dark" },
    verification: "confirmado-fonte",
  },
  {
    id: "quartzos",
    name: "Quartzos",
    lead: "Superfície uniforme, desenho controlado.",
    description:
      "Para projetos que pedem cor contínua e padrão regular entre as peças. Disponibilidade a confirmar com a Parogi.",
    applications: ["Cozinhas", "Banheiros"],
    image: { alt: "Textura de quartzo", ratio: 3 / 2, tone: "warm" },
    verification: "a-validar",
  },
  {
    id: "quartzitos",
    name: "Quartzitos",
    lead: "A natureza em grande formato.",
    description:
      "Pedras naturais de desenho marcante, usadas em ilhas e paredes de destaque. Disponibilidade a confirmar com a Parogi.",
    applications: ["Ilhas", "Painéis e paredes"],
    image: { alt: "Textura de quartzito", ratio: 3 / 2, tone: "light" },
    verification: "a-validar",
  },
];
