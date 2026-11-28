"use client";

import { motion, useInView, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { useRef, type ReactNode, type ElementType } from "react";
import { ease } from "@/lib/motion";

/**
 * Text Mask Reveal: cada linha sobe por trás de uma máscara.
 * `lines` define as quebras editoriais (não depende de medir o DOM → sem CLS).
 */
export function MaskLines({
  lines,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.09,
  immediate = false,
  id,
}: {
  lines: ReactNode[];
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** Anima ao montar (hero) em vez de ao entrar na tela. */
  immediate?: boolean;
  id?: string;
}) {
  const reduce = useReducedMotion();
  // O gatilho fica no elemento pai: as linhas começam fora da máscara
  // (recortadas pelo overflow) e nunca seriam "vistas" individualmente.
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const state = reduce || immediate || inView ? "show" : "hidden";
  return (
    <Tag className={className} id={id} ref={ref}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
          <motion.span
            className="block will-change-transform"
            initial={reduce ? false : "hidden"}
            animate={state}
            variants={{
              hidden: { y: "105%" },
              show: {
                y: "0%",
                transition: { duration: 1.1, ease: ease.out, delay: delay + i * stagger },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Entrada suave (opacidade + deslocamento curto). */
export function FadeUp({
  children,
  delay = 0,
  className = "",
  immediate = false,
  ...rest
}: { children: ReactNode; delay?: number; className?: string; immediate?: boolean } & Omit<
  HTMLMotionProps<"div">,
  "children"
>) {
  const reduce = useReducedMotion();
  const trigger = immediate
    ? { animate: { opacity: 1, y: 0 } }
    : { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -10% 0px" } };
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      {...trigger}
      transition={{ duration: 0.9, ease: ease.out, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/**
 * Architectural Image Reveal: recorte vertical ou horizontal que abre a imagem,
 * com leve escala interna.
 */
export function ClipReveal({
  children,
  direction = "up",
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  direction?: "up" | "left" | "seam";
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const from =
    direction === "up"
      ? "inset(100% 0% 0% 0%)"
      : direction === "left"
        ? "inset(0% 100% 0% 0%)"
        : "inset(0% 50% 0% 50%)";
  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={reduce ? false : { clipPath: from }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 1.3, ease: ease.slab, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1.8, ease: ease.out, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** Linha arquitetônica que se expande na entrada da seção. */
export function Rule({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      aria-hidden
      className={`rule ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: ease.inout, delay }}
    />
  );
}

/** Cabeçalho de seção: número + rótulo + linha. */
export function SectionIndex({
  n,
  label,
  className = "",
}: {
  n: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="t-num text-lg text-vein">{n}</span>
      <span className="t-eyebrow">{label}</span>
      <Rule className="flex-1" delay={0.15} />
    </div>
  );
}
