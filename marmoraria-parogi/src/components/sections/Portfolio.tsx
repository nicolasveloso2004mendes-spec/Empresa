"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, useState } from "react";
import { Media } from "../ui/Media";
import { MaskLines, SectionIndex, FadeUp } from "../ui/Reveal";
import { Lightbox } from "../ui/Lightbox";
import { projects } from "@/data/projects";
import { company } from "@/data/company";
import { ease } from "@/lib/motion";

/**
 * SEÇÃO 05 — PORTFÓLIO ARQUITETÔNICO
 * Galeria horizontal com rolagem NATIVA (scroll-snap). A rolagem vertical
 * da página nunca é capturada. Botões ← → para mouse/teclado, arrastar no toque.
 * Clique abre o lightbox; vídeos tocam só lá, sob demanda, um por vez.
 *
 * Comparador antes/depois: não implementado porque não há pares reais de fotos.
 * Nunca crie comparações artificiais.
 */
export function Portfolio() {
  const track = useRef<HTMLUListElement>(null);
  const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const { scrollXProgress } = useScroll({ container: track });
  const bar = useSpring(scrollXProgress, { stiffness: 160, damping: 30 });

  const scrollBy = (d: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth * 0.7, behavior: reduce ? "auto" : "smooth" });
  };

  const widthFor = (layout: string) =>
    layout === "portrait"
      ? "w-[72vw] sm:w-[44vw] lg:w-[30vw]"
      : layout === "landscape"
        ? "w-[86vw] sm:w-[64vw] lg:w-[46vw]"
        : "w-[90vw] sm:w-[78vw] lg:w-[62vw]";

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="on-dark section relative z-10 overflow-hidden bg-basalt text-chalk"
    >
      <div className="wrap">
        <SectionIndex n="05" label="Portfólio" />
        <div className="mt-14 flex flex-col gap-8 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <MaskLines
            id="projetos-title"
            className="t-h2 max-w-[13ch]"
            lines={["Projetos que", <>transformam <em className="text-vein-light">espaços.</em></>]}
          />
          <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-end">
            <FadeUp className="max-w-xs text-sm text-chalk/60 lg:text-right">
              Trabalhos executados pela Parogi. Mais projetos no{" "}
              <a href={company.instagram.href} target="_blank" rel="noopener noreferrer" className="link-line text-chalk">
                Instagram {company.instagram.handle}
              </a>
              .
            </FadeUp>
            <div className="hidden gap-2 sm:flex">
              <button type="button" onClick={() => scrollBy(-1)} className="grid h-12 w-12 place-items-center border border-line-inv transition-colors hover:bg-chalk hover:text-graphite" aria-label="Projetos anteriores">
                <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden className="rotate-180">
                  <path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" fill="none" />
                </svg>
              </button>
              <button type="button" onClick={() => scrollBy(1)} className="grid h-12 w-12 place-items-center border border-line-inv transition-colors hover:bg-chalk hover:text-graphite" aria-label="Próximos projetos">
                <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden>
                  <path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" fill="none" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory items-end gap-3 overflow-x-auto overscroll-x-contain px-[var(--gutter)] sm:gap-6 lg:mt-20"
        aria-label="Galeria de projetos"
      >
        {projects.map((p, k) => (
          <motion.li
            key={p.id}
            className={`${widthFor(p.layout)} shrink-0 snap-start scroll-ml-[var(--gutter)]`}
            initial={reduce ? false : { opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px -5% 0px -5%" }}
            transition={{ duration: 1, ease: ease.out, delay: Math.min(k, 3) * 0.08 }}
          >
            <button
              type="button"
              onClick={() => setLb(k)}
              className="group relative block w-full overflow-hidden text-left"
              style={{ aspectRatio: String(p.image.ratio) }}
              aria-label={`Abrir ${p.video ? "vídeo" : "foto"}: ${p.label}`}
            >
              <div className="h-full w-full transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]">
                <Media
                  item={p.image}
                  sizes="(max-width: 639px) 86vw, (max-width: 1023px) 64vw, 46vw"
                  className="h-full w-full"
                  pendingLabel={p.video ? "Vídeo Parogi pendente" : "Foto Parogi pendente"}
                />
              </div>
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt/80 via-basalt/0 to-basalt/0 opacity-70 transition-opacity duration-700 group-hover:opacity-100"
              />
              {p.video && (
                <span aria-hidden className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-chalk/60 text-chalk transition-transform duration-500 group-hover:scale-110">
                  <svg width="12" height="14" viewBox="0 0 12 14"><path d="M0 0l12 7-12 7z" fill="currentColor" /></svg>
                </span>
              )}
              <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 overflow-hidden sm:inset-x-6 sm:bottom-5">
                <span className="translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:translate-y-[130%] lg:group-hover:translate-y-0 lg:group-focus-visible:translate-y-0">
                  <span className="t-eyebrow block text-chalk/60">{p.category}</span>
                  <span className="mt-1 block font-display text-2xl text-chalk">{p.label}</span>
                </span>
                <span className="t-num text-sm text-chalk/70">{String(k + 1).padStart(2, "0")}</span>
              </span>
            </button>
          </motion.li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ul>

      <div className="wrap mt-8">
        <div className="relative h-px bg-line-inv" aria-hidden>
          <motion.div className="absolute inset-y-0 left-0 w-full origin-left bg-chalk" style={{ scaleX: bar }} />
        </div>
      </div>

      <Lightbox
        label="Projetos"
        slides={projects.map((p) => ({ image: p.image, caption: p.label, video: p.video }))}
        index={lb}
        onIndex={setLb}
        onClose={() => setLb(null)}
      />
    </section>
  );
}
