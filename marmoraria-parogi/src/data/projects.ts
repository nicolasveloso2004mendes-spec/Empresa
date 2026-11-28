import type { MediaItem, VideoItem } from "./media";

/**
 * Portfólio. Somente trabalhos executados pela Parogi, com foto obtida
 * de forma autorizada e registrada em src/data/image-audit.md.
 *
 * Não informe nome de cliente nem endereço da obra. `label` descreve o
 * ambiente ("Cozinha", "Lavatório"), nunca uma pessoa ou local.
 *
 * Enquanto não houver fotos reais, os itens abaixo são ESPAÇOS RESERVADOS:
 * `image.src` vazio faz o site mostrar a textura neutra com a etiqueta
 * "Foto Parogi pendente".
 */
export type Project = {
  id: string;
  label: string;
  category: string;
  /** Formato na galeria editorial. */
  layout: "portrait" | "landscape" | "wide";
  image: MediaItem;
  video?: VideoItem;
};

export const projects: Project[] = [
  {
    id: "p01",
    label: "Cozinha",
    category: "Bancadas",
    layout: "portrait",
    image: { alt: "Espaço reservado: cozinha executada pela Parogi", ratio: 4 / 5, tone: "light" },
  },
  {
    id: "p02",
    label: "Área gourmet",
    category: "Ilhas",
    layout: "landscape",
    image: { alt: "Espaço reservado: área gourmet executada pela Parogi", ratio: 3 / 2, tone: "dark" },
  },
  {
    id: "p03",
    label: "Lavatório",
    category: "Banheiros",
    layout: "portrait",
    image: { alt: "Espaço reservado: lavatório executado pela Parogi", ratio: 4 / 5, tone: "warm" },
  },
  {
    id: "p04",
    label: "Instalação",
    category: "Vídeo",
    layout: "wide",
    image: { alt: "Espaço reservado: vídeo de instalação da Parogi", ratio: 16 / 9, tone: "dark" },
    video: { alt: "Vídeo de instalação (pendente)" },
  },
  {
    id: "p05",
    label: "Escada",
    category: "Escadas",
    layout: "portrait",
    image: { alt: "Espaço reservado: escada executada pela Parogi", ratio: 4 / 5, tone: "light" },
  },
  {
    id: "p06",
    label: "Banheiro",
    category: "Banheiros",
    layout: "landscape",
    image: { alt: "Espaço reservado: banheiro executado pela Parogi", ratio: 3 / 2, tone: "warm" },
  },
];

/** Fotos reais para a seção "A beleza está nos detalhes". */
export const details: MediaItem[] = [
  { alt: "Espaço reservado: detalhe de acabamento de borda", ratio: 4 / 5, tone: "light" },
  { alt: "Espaço reservado: textura de pedra em close", ratio: 1, tone: "dark" },
  { alt: "Espaço reservado: estrutura da Parogi", ratio: 3 / 2, tone: "warm" },
];

/** Hero. Ao receber fotos e vídeos reais, preencha `src` e `video`. */
export const hero: { image: MediaItem; slab: MediaItem; video?: VideoItem } = {
  image: {
    alt: "Ambiente com pedra natural executado pela Marmoraria Parogi",
    ratio: 16 / 9,
    tone: "dark",
    focus: "50% 50%",
    focusMobile: "60% 50%",
  },
  slab: { alt: "Chapa de pedra natural", ratio: 3 / 4, tone: "light" },
  video: undefined,
};
