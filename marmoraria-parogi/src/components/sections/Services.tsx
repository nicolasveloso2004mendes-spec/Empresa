"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { Media } from "../ui/Media";
import { MaskLines, SectionIndex, FadeUp } from "../ui/Reveal";
import { Arrow } from "../ui/Magnetic";
import { services as all } from "@/data/services";
import { isVisible, PREVIEW_MODE } from "@/data/company";
import { waLink } from "@/lib/whatsapp";
import { ease } from "@/lib/motion";

/**
 * SEÇÃO 03 — APLICAÇÕES E SOLUÇÕES
 * Desktop: lista numerada (tabs) + imagem grande fixa (sticky) que troca
 * com recorte a partir da costura central, eco do Stone Reveal.
 * Mobile: acordeão com imagem dentro do item aberto.
 * Cada serviço tem mensagem de WhatsApp própria.
 */
export function Services() {
  const services = all.filter((s) => isVisible(s.verification));
  const [active, setActive] = useState(0);
  const [openMobile, setOpenMobile] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = services[active];

  if (!services.length) return null;

  const onKey = (e: KeyboardEvent, i: number) => {
    let n = i;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") n = (i + 1) % services.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") n = (i - 1 + services.length) % services.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = services.length - 1;
    else return;
    e.preventDefault();
    setActive(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <section
      id="aplicacoes"
      aria-labelledby="aplicacoes-title"
      className="on-dark section relative z-10 bg-graphite text-chalk"
    >
      <div className="wrap">
        <SectionIndex n="03" label="Aplicações e soluções" />
        <div className="mt-14 flex flex-col gap-6 lg:mt-20 lg:flex-row lg:items-end lg:justify-between">
          <MaskLines
            id="aplicacoes-title"
            className="t-h2 max-w-[14ch]"
            lines={["Pedra natural", <>onde o projeto <em className="text-vein-light">pede.</em></>]}
          />
          <FadeUp className="max-w-sm text-chalk/65">
            Escolha uma aplicação para ver como trabalhamos e pedir um orçamento específico.
            {PREVIEW_MODE && (
              <span className="mt-3 block">
                <span className="preview-mark">Prévia · lista a validar com a Parogi</span>
              </span>
            )}
          </FadeUp>
        </div>

        {/* ── Desktop ── */}
        <div className="mt-16 hidden gap-10 lg:grid lg:grid-cols-12">
          <div role="tablist" aria-label="Aplicações" aria-orientation="vertical" className="col-span-5 border-t border-line-inv">
            {services.map((s, i) => {
              const selected = i === active;
              return (
                <button
                  key={s.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  role="tab"
                  id={`${baseId}-tab-${s.id}`}
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className="group relative flex w-full items-baseline gap-6 border-b border-line-inv py-6 text-left"
                >
                  <span className={`t-num text-base transition-colors duration-300 ${selected ? "text-vein-light" : "text-chalk/55"}`}>
                    {s.number}
                  </span>
                  <span
                    className={`t-h3 transition-[color,transform] duration-500 ${
                      selected ? "translate-x-2 text-chalk" : "text-chalk/45 group-hover:text-chalk/80"
                    }`}
                  >
                    {s.title}
                  </span>
                  <motion.span
                    aria-hidden
                    className="absolute bottom-[-1px] left-0 h-px w-full origin-left bg-vein-light"
                    initial={false}
                    animate={{ scaleX: selected ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: ease.inout }}
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`${baseId}-panel`}
            aria-labelledby={`${baseId}-tab-${current.id}`}
            className="col-span-6 col-start-7"
          >
            <div className="sticky top-[calc(var(--header-h)+2rem)]">
              <div className="relative aspect-[4/5] max-h-[70vh] w-full overflow-hidden bg-basalt">
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.div
                    key={current.id}
                    className="absolute inset-0"
                    initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 50% 0% 50%)" }}
                    animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
                    exit={{ opacity: 1 }}
                    transition={{ duration: 0.9, ease: ease.slab }}
                  >
                    <motion.div
                      className="h-full w-full"
                      initial={reduce ? false : { scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 1.4, ease: ease.out }}
                    >
                      <Media item={current.image} sizes="45vw" className="h-full w-full" />
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
                <span className="t-num absolute right-5 top-4 z-10 text-6xl text-chalk/85">{current.number}</span>
              </div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4, ease: ease.out }}
                  className="mt-8 grid grid-cols-[1fr_auto] items-end gap-8"
                >
                  <div>
                    <p className="text-chalk/75">{current.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-chalk/55">
                      {current.details.map((d) => (
                        <li key={d}>— {d}</li>
                      ))}
                    </ul>
                  </div>
                  <a
                    href={waLink(current.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--light whitespace-nowrap"
                  >
                    Pedir orçamento <Arrow />
                  </a>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* ── Mobile ── */}
        <ul className="mt-12 border-t border-line-inv lg:hidden">
          {services.map((s, i) => {
            const open = openMobile === i;
            const panelId = `${baseId}-m-${s.id}`;
            return (
              <li key={s.id} className="border-b border-line-inv">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenMobile(open ? null : i)}
                    className="flex min-h-16 w-full items-center gap-4 py-4 text-left"
                  >
                    <span className={`t-num text-sm ${open ? "text-vein-light" : "text-chalk/55"}`}>{s.number}</span>
                    <span className="flex-1 font-display text-[1.6rem] leading-tight">{s.title}</span>
                    <span
                      aria-hidden
                      className={`relative h-4 w-4 transition-transform duration-500 ${open ? "rotate-45" : ""}`}
                    >
                      <span className="absolute left-0 top-1/2 h-px w-4 bg-current" />
                      <span className="absolute left-1/2 top-0 h-4 w-px bg-current" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={panelId}
                      initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                      exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: ease.inout }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8">
                        <Media item={s.image} sizes="100vw" className="aspect-[4/3] w-full" />
                        <p className="mt-5 text-chalk/75">{s.summary}</p>
                        <a
                          href={waLink(s.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--light mt-6 w-full justify-center"
                        >
                          Pedir orçamento <Arrow />
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
