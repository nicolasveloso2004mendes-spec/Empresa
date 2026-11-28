"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Media } from "../ui/Media";
import { MaskLines, SectionIndex } from "../ui/Reveal";
import { Arrow, Magnetic } from "../ui/Magnetic";
import { Lightbox } from "../ui/Lightbox";
import { materials as all } from "@/data/materials";
import { isVisible } from "@/data/company";
import { waLink } from "@/lib/whatsapp";
import { ease } from "@/lib/motion";

/**
 * SEÇÃO 04 — SHOWROOM DIGITAL DE PEDRAS
 * Seletor de categorias; a nova textura abre a partir da costura central
 * (mesma assinatura do hero) enquanto a anterior escurece por baixo.
 * "Ampliar textura" abre o lightbox com zoom para ver os veios.
 */
export function Showroom() {
  const materials = all.filter((m) => isVisible(m.verification));
  const [i, setI] = useState(0);
  const [lb, setLb] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  if (!materials.length) return null;
  const m = materials[i];

  const onKey = (e: KeyboardEvent, k: number) => {
    let n = k;
    if (e.key === "ArrowRight") n = (k + 1) % materials.length;
    else if (e.key === "ArrowLeft") n = (k - 1 + materials.length) % materials.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = materials.length - 1;
    else return;
    e.preventDefault();
    setI(n);
    tabs.current[n]?.focus();
  };

  return (
    <section id="materiais" aria-labelledby="materiais-title" className="section relative z-10 bg-chalk text-graphite">
      <div className="wrap">
        <SectionIndex n="04" label="Showroom digital" />
        <MaskLines
          id="materiais-title"
          className="t-h2 mt-14 max-w-[16ch] lg:mt-20"
          lines={["Explore a essência", <>de cada <em>material.</em></>]}
        />

        <div
          role="tablist"
          aria-label="Materiais"
          className="no-scrollbar -mx-[var(--gutter)] mt-12 flex snap-x gap-8 overflow-x-auto px-[var(--gutter)] lg:mt-16 lg:gap-14"
        >
          {materials.map((mat, k) => {
            const sel = k === i;
            return (
              <button
                key={mat.id}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                role="tab"
                id={`${id}-t-${mat.id}`}
                aria-selected={sel}
                aria-controls={`${id}-panel`}
                tabIndex={sel ? 0 : -1}
                onClick={() => setI(k)}
                onKeyDown={(e) => onKey(e, k)}
                className="group relative flex min-h-12 shrink-0 snap-start items-baseline gap-2 pb-3"
              >
                <span className={`t-num text-xs ${sel ? "text-vein" : "text-stone"}`}>0{k + 1}</span>
                <span
                  className={`font-display text-[1.7rem] leading-none transition-colors duration-300 lg:text-[2.4rem] ${
                    sel ? "text-graphite" : "text-stone group-hover:text-slate"
                  }`}
                >
                  {mat.name}
                </span>
                {mat.verification === "a-validar" && <span className="preview-mark ml-1 self-center">a validar</span>}
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-px origin-left bg-graphite"
                  initial={false}
                  animate={{ scaleX: sel ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: ease.inout }}
                />
              </button>
            );
          })}
        </div>
        <div className="h-px bg-line" />

        <div
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-t-${m.id}`}
          className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12"
        >
          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={() => setLb(i)}
              className="group relative block aspect-[4/3] w-full overflow-hidden bg-basalt sm:aspect-[3/2]"
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={m.id}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 50% 0% 50%)" }}
                  animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 1.1, ease: ease.slab }}
                >
                  <motion.div
                    className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    initial={reduce ? false : { scale: 1.14 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.6, ease: ease.out }}
                  >
                    <Media item={m.image} sizes="(max-width: 1023px) 100vw, 64vw" className="h-full w-full" />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
              <span className="absolute right-4 top-4 z-10 inline-flex min-h-11 items-center gap-2 bg-chalk/90 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-graphite opacity-100 transition-opacity lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.3">
                  <circle cx="6" cy="6" r="4.5" />
                  <path d="M9.5 9.5L13 13M6 4v4M4 6h4" />
                </svg>
                Ampliar<span className="sr-only"> textura de {m.name}</span>
              </span>
            </button>
          </div>

          <div className="flex flex-col lg:col-span-4">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={m.id}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: ease.out }}
              >
                <p className="t-num text-vein">0{i + 1} — {m.name}</p>
                <h3 className="t-h3 mt-4">{m.lead}</h3>
                <p className="mt-5 text-slate">{m.description}</p>
                <p className="t-eyebrow mt-8 text-stone">Aplicações comuns</p>
                <ul className="mt-3 border-t border-line">
                  {m.applications.map((a) => (
                    <li key={a} className="flex items-center justify-between border-b border-line py-3 text-sm">
                      {a}
                      <span aria-hidden className="h-1 w-1 bg-vein" />
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
            <div className="mt-10 lg:mt-auto lg:pt-10">
              <p className="mb-4 text-sm text-slate">
                Estoque e chapas variam. Consulte os materiais disponíveis para o seu projeto.
              </p>
              <Magnetic>
                <a
                  href={waLink(
                    `Olá! Vi o site da Marmoraria Parogi e quero consultar ${m.name.toLowerCase()} disponíveis para o meu projeto.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                >
                  Consultar materiais <Arrow />
                </a>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>

      <Lightbox
        label="Showroom"
        zoomable
        slides={materials.map((x) => ({ image: x.image, caption: x.name }))}
        index={lb}
        onIndex={(n) => {
          setLb(n);
          setI(n);
        }}
        onClose={() => setLb(null)}
      />
    </section>
  );
}
