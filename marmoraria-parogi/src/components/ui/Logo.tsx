import Image from "next/image";

/**
 * Logotipo. O arquivo original ainda não foi obtido (ver image-audit.md).
 * Quando a Parogi enviar o logo, salve em /public/images/brand/logo.svg
 * (versão escura) e logo-light.svg (versão clara) e preencha LOGO abaixo.
 * Até lá, usamos uma assinatura tipográfica neutra, sem imitar a marca.
 */
const LOGO: { dark: string; light: string; width: number; height: number } | null = null;

export function Logo({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  if (LOGO) {
    return (
      <Image
        src={tone === "dark" ? LOGO.dark : LOGO.light}
        alt="Marmoraria Parogi"
        width={LOGO.width}
        height={LOGO.height}
        className={className}
        priority
      />
    );
  }
  return (
    <span role="img" className={`inline-flex flex-col leading-none ${className}`} aria-label="Marmoraria Parogi">
      <span aria-hidden className="font-display text-[1.55rem] tracking-[0.02em]">
        Parogi
      </span>
      <span aria-hidden className="mt-1 text-[0.56rem] font-semibold uppercase tracking-[0.42em] opacity-85">
        Marmoraria
      </span>
    </span>
  );
}
