"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Media } from "../ui/Media";
import { ClipReveal, FadeUp, MaskLines, SectionIndex, Rule } from "../ui/Reveal";
import { details } from "@/data/projects";
import { company } from "@/data/company";

/**
 * SEÇÃO 02 — A BELEZA ESTÁ NOS DETALHES
 * Composição editorial assimétrica com Depth Parallax: cada imagem rola
 * em uma velocidade. Texto limitado a fatos verificados (sem história,
 * anos de mercado ou números inventados).
 */
export function Details() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], ["6%", "-10%"]);
  const yB = useTransform(scrollYProgress, [0, 1], ["18%", "-22%"]);
  const yC = useTransform(scrollYProgress, [0, 1], ["10%", "-6%"]);
  const p = (v: typeof yA) => (reduce ? undefined : { y: v });

  return (
    <section
      ref={ref}
      id="detalhes"
      aria-labelledby="detalhes-title"
      className="section relative z-10 bg-mineral text-graphite"
    >
      <div className="wrap">
        <SectionIndex n="02" label="A beleza está nos detalhes" />

        <div className="mt-14 grid gap-14 lg:mt-24 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <MaskLines
              id="detalhes-title"
              className="t-display"
              lines={[
                "Cada pedra carrega",
                <>
                  uma <em>identidade.</em>
                </>,
                "Cada projeto,",
                <>
                  uma <em>história.</em>
                </>,
              ]}
            />
          </div>
          <div className="flex flex-col justify-end lg:col-span-4 lg:col-start-9">
            <FadeUp>
              <p className="t-lead text-slate">
                Nenhuma chapa se repete. O desenho dos veios, o tom e a textura mudam de um bloco para outro,
                e é isso que torna cada bancada, cada lavatório e cada escada única.
              </p>
              <p className="mt-5 text-slate">
                Na {company.name}, em {company.address.city}, mármores e granitos viram peças pensadas para o
                seu ambiente.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* Composição de imagens em profundidade */}
        <div className="relative mt-20 grid grid-cols-12 gap-3 sm:gap-6 lg:mt-32">
          <motion.figure style={p(yA)} className="col-span-7 lg:col-span-5">
            <ClipReveal direction="up" className="aspect-[4/5]">
              <Media item={details[0]} sizes="(max-width: 1023px) 58vw, 40vw" className="h-full w-full" />
            </ClipReveal>
            <figcaption className="mt-3 flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-stone">
              <span className="t-num text-vein">a.</span> Acabamento
            </figcaption>
          </motion.figure>

          <motion.figure style={p(yB)} className="col-span-5 mt-[30%] lg:col-span-3 lg:col-start-7 lg:mt-[45%]">
            <ClipReveal direction="seam" className="aspect-square" delay={0.1}>
              <Media item={details[1]} sizes="(max-width: 1023px) 40vw, 24vw" className="h-full w-full" />
            </ClipReveal>
            <figcaption className="mt-3 flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-stone">
              <span className="t-num text-vein">b.</span> Textura
            </figcaption>
          </motion.figure>

          <motion.figure
            style={p(yC)}
            className="col-span-10 col-start-3 -mt-6 sm:-mt-24 lg:col-span-3 lg:col-start-10 lg:mt-[12%]"
          >
            <ClipReveal direction="left" className="aspect-[3/2] lg:aspect-[3/4]" delay={0.2}>
              <Media item={details[2]} sizes="(max-width: 1023px) 80vw, 24vw" className="h-full w-full" />
            </ClipReveal>
            <figcaption className="mt-3 flex items-baseline gap-3 text-xs uppercase tracking-[0.18em] text-stone">
              <span className="t-num text-vein">c.</span> Estrutura
            </figcaption>
          </motion.figure>
        </div>

        {/* Fatos verificáveis */}
        <dl className="mt-24 grid gap-0 sm:grid-cols-3 lg:mt-36">
          {[
            ["Materiais", "Mármores e granitos"],
            ["Onde estamos", `${company.address.street}, ${company.address.city} — ${company.address.state}`],
            ["Atendimento", "Telefone, WhatsApp e presencial"],
          ].map(([k, v], i) => (
            <div key={k} className="py-6 sm:px-6 sm:first:pl-0">
              <Rule className="mb-6" delay={i * 0.12} />
              <dt className="t-eyebrow text-stone">{k}</dt>
              <dd className="mt-3 font-display text-2xl leading-tight">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
