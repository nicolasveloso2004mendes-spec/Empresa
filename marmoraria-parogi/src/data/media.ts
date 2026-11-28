/**
 * Uma imagem do site.
 *
 * `src` vazio = foto real ainda não recebida. O componente <Media> mostra
 * então uma textura ilustrativa neutra com a etiqueta "Foto Parogi pendente".
 * Para ativar uma foto real: rode `npm run assets:images` e preencha `src`
 * com o caminho gerado em /public/images/... (ver README).
 */
export type Tone = "light" | "dark" | "warm";

export type MediaItem = {
  src?: string;
  alt: string;
  /** Proporção natural (largura / altura) para reservar espaço e evitar CLS. */
  ratio: number;
  /** Textura neutra usada enquanto a foto real não existe. */
  tone: Tone;
  /** Ponto focal para object-position (ex.: "50% 40%"). */
  focus?: string;
  /** Ponto focal específico para telas estreitas. */
  focusMobile?: string;
};

export type VideoItem = {
  /** Arquivos gerados por `npm run assets:videos` em /public/videos/... */
  srcDesktop?: string;
  srcMobile?: string;
  poster?: string;
  alt: string;
};
