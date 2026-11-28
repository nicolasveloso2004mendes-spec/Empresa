import Image from "next/image";
import type { MediaItem } from "@/data/media";
import { PREVIEW_MODE } from "@/data/company";

type Props = {
  item: MediaItem;
  sizes: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Rótulo do espaço reservado (ex.: "Foto Parogi pendente"). */
  pendingLabel?: string;
  /** Espelha horizontalmente (usado no efeito de chapa espelhada). */
  mirrored?: boolean;
  /** Esconde a etiqueta de pendência (para camadas decorativas). */
  hideTag?: boolean;
  /** Classes extras para posicionar a etiqueta de pendência. */
  tagClassName?: string;
};

/**
 * Imagem do site. Sem `item.src`, mostra a textura ilustrativa neutra do tom
 * correspondente e, no modo prévia, a etiqueta de foto pendente.
 * O wrapper deve definir o tamanho (ex.: aspect-ratio ou altura).
 */
export function Media({
  item,
  sizes,
  priority,
  className = "",
  imgClassName = "",
  pendingLabel = "Foto Parogi pendente",
  mirrored,
  hideTag,
  tagClassName = "",
}: Props) {
  const pending = !item.src;
  const src = item.src ?? `/images/placeholders/${item.tone}.webp`;
  return (
    <div className={`media-frame ${className}`}>
      <Image
        src={src}
        alt={pending ? "" : item.alt}
        aria-hidden={pending || undefined}
        fill
        sizes={sizes}
        priority={priority}
        quality={pending ? 60 : 82}
        className={`object-cover ${imgClassName}`}
        style={{
          objectPosition: item.focus ?? "50% 50%",
          transform: mirrored ? "scaleX(-1)" : undefined,
        }}
      />
      {pending && PREVIEW_MODE && !hideTag && (
        <span aria-hidden className={`pending-tag ${tagClassName}`}>
          <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-vein-light" />
          {pendingLabel}
        </span>
      )}
    </div>
  );
}
