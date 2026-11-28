"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { Media } from "../ui/Media";
import { MaskLines, SectionIndex, FadeUp, ClipReveal } from "../ui/Reveal";
import { Arrow } from "../ui/Magnetic";
import { company, PREVIEW_MODE } from "@/data/company";
import { ease } from "@/lib/motion";

/** Fluxo sugerido no briefing. Validar cada etapa com a Parogi. */
const steps = [
  {
    n: "01",
    title: "Entendimento do projeto",
    text: "Você conta o que precisa: ambiente, uso, estilo. Plantas, fotos e referências ajudam desde o primeiro contato.",
  },
  {
    n: "02",
    title: "Escolha dos materiais",
    text: "Mármore ou granito, tom e desenho. A escolha é feita vendo a pedra, porque cada chapa é única.",
  },
  {
    n: "03",
    title: "Medidas e acabamentos",
    text: "Definição de medidas, recortes, bordas e detalhes que fazem a peça se encaixar no ambiente.",
  },
  {
    n: "04",
    title: "Produção e instalação",
    text: "A pedra é cortada, acabada e preparada para o seu espaço. Condições de instalação combinadas no orçamento.",
  },
];

const processImage = { alt: "Espaço reservado: produção na Parogi", ratio: 4 / 5, tone: "warm" as const };

export function Process() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="processo" aria-labelledby="processo-title" className="section relative z-10 bg-mineral text-graphite">
      <div className="wrap">
        <SectionIndex n="06" label="Do projeto ao acabamento" />

        <div className="mt-14 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <MaskLines
                id="processo-title"
                className="t-h2"
                lines={["Do primeiro", "contato à", <><em>última</em> borda.</>]}
              />
              {PREVIEW_MODE && (
                <p className="mt-5">
                  <span className="preview-mark">Prévia · etapas a validar com a Parogi</span>
                </p>
              )}
              <ClipReveal direction="up" className="mt-10 hidden aspect-[4/5] max-w-sm lg:block">
                <Media item={processImage} sizes="30vw" className="h-full w-full" />
              </ClipReveal>
            </div>
          </div>

          <ol ref={ref} className="relative lg:col-span-6 lg:col-start-7">
            <span aria-hidden className="absolute bottom-0 left-[0.65rem] top-0 w-px bg-line lg:left-[1.1rem]" />
            <motion.span
              aria-hidden
              className="absolute bottom-0 left-[0.65rem] top-0 w-px origin-top bg-vein lg:left-[1.1rem]"
              style={reduce ? undefined : { scaleY: line }}
            />
            {steps.map((s, i) => (
              <li key={s.n} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-16 last:pb-0 lg:grid-cols-[4rem_1fr] lg:gap-8 lg:pb-24">
                <motion.span
                  aria-hidden
                  className="relative z-10 mt-3 h-3 w-3 translate-x-[0.3rem] rotate-45 border border-vein bg-mineral lg:translate-x-[0.75rem]"
                  initial={reduce ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -30% 0px" }}
                  transition={{ duration: 0.6, ease: ease.out }}
                />
                <FadeUp delay={i * 0.04}>
                  <span aria-hidden className="t-num block text-[clamp(3.5rem,2.5rem+4vw,6.5rem)] leading-none text-sand">{s.n}</span>
                  <h3 className="t-h3 -mt-4 lg:-mt-6">{s.title}</h3>
                  <p className="mt-4 max-w-md text-slate">{s.text}</p>
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>

        {/* Avaliações: nenhuma nota inventada. Exibe nota/quantidade só se company.googleRating for preenchido. */}
        <FadeUp className="mt-24 grid gap-8 border-t border-line pt-12 lg:mt-36 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-eyebrow text-stone">Avaliações</p>
            {company.googleRating ? (
              <p className="mt-4 font-display text-5xl">
                {company.googleRating.value.toFixed(1).replace(".", ",")}
                <span className="ml-3 align-middle font-sans text-sm text-slate">
                  {company.googleRating.count} avaliações no Google · consultado em {company.googleRating.checkedAt}
                </span>
              </p>
            ) : (
              <p className="t-h3 mt-4">Veja o que dizem os clientes da Parogi.</p>
            )}
          </div>
          <div className="flex flex-col justify-end gap-4 lg:col-span-6 lg:col-start-7 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-sm text-slate">
              As avaliações estão no perfil oficial da Parogi no Google, publicadas pelos próprios clientes.
            </p>
            <a href={company.googleProfile} target="_blank" rel="noopener noreferrer" className="btn btn--ghost shrink-0">
              Ver no Google <Arrow />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
