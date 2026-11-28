"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Media } from "../ui/Media";
import { MaskLines, FadeUp } from "../ui/Reveal";
import { Magnetic, Arrow } from "../ui/Magnetic";
import { hero } from "@/data/projects";
import { company } from "@/data/company";
import { ease } from "@/lib/motion";
import { useMediaQuery } from "@/lib/useMedia";

/**
 * SEÇÃO 01 — HERO
 *
 * PAROGI STONE REVEAL (assinatura do projeto)
 * Inspirado no "bookmatch": duas chapas cortadas do mesmo bloco, abertas
 * como um livro, formam um desenho espelhado. A sequência:
 *   1. uma costura de luz aparece no centro do palco;
 *   2. a chapa se abre a partir da costura (clip-path), com os veios espelhados;
 *   3. os veios clareiam, como uma pedra sendo polida;
 *   4. as duas metades se afastam e revelam o ambiente (foto ou vídeo real).
 * Só transform, opacity e clip-path → leve, sem WebGL.
 * Com prefers-reduced-motion, tudo aparece já aberto.
 */
export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0.25]);

  const T = reduce ? 0 : 1; // multiplica atrasos
  const textDelay = 0.55 * T;

  return (
    <section
      ref={ref}
      id="topo"
      aria-labelledby="hero-title"
      className="on-dark sticky top-0 isolate min-h-[100svh] overflow-hidden bg-basalt text-chalk"
    >
      {/* ─── Palco da pedra ─── */}
      <motion.div
        className="absolute inset-0 lg:left-[40%]"
        style={reduce ? undefined : { y: stageY }}
      >
        <StoneReveal reduce={!!reduce} />
      </motion.div>

      {/* Véu para leitura do texto (mobile: base; desktop: lateral) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgb(18_20_19/0.45)_0%,rgb(18_20_19/0.05)_18%,rgb(18_20_19/0.35)_34%,rgb(18_20_19/0.88)_52%,#121413_70%)] lg:bg-[linear-gradient(90deg,#121413_0%,#121413_40%,rgb(18_20_19/0.6)_50%,rgb(18_20_19/0)_70%),linear-gradient(0deg,rgb(18_20_19/0.6)_0%,rgb(18_20_19/0)_30%)]"
      />

      {/* Linhas arquitetônicas */}
      <motion.div
        aria-hidden
        className="absolute left-[var(--gutter)] right-[var(--gutter)] top-[calc(var(--header-h)+0.5rem)] h-px origin-left bg-chalk/15"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.6, ease: ease.inout, delay: 0.3 * T }}
      />

      {/* ─── Texto ─── */}
      <motion.div
        className="wrap relative z-10 flex min-h-[100svh] flex-col justify-end pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[calc(var(--header-h)+6rem)] lg:justify-center lg:pb-24 lg:pt-[calc(var(--header-h)+3rem)]"
        style={reduce ? undefined : { y: textY, opacity: fade }}
      >
        <FadeUp immediate delay={textDelay} className="mb-6 flex items-center gap-3 lg:mb-10">
          <span className="t-num text-vein-light">01</span>
          <span className="t-eyebrow text-chalk/70">
            <span className="hidden sm:inline">Mármores e granitos · </span>
            {company.address.city} — {company.address.state}
          </span>
        </FadeUp>

        <MaskLines
          as="h1"
          id="hero-title"
          immediate
          delay={textDelay + 0.1}
          stagger={0.11}
          className="t-mega max-w-[11ch] lg:max-w-none"
          lines={[
            "A natureza",
            "em sua forma",
            <>
              mais <em className="text-vein-light">sofisticada.</em>
            </>,
          ]}
        />

        <div className="mt-6 grid gap-6 lg:mt-14 lg:gap-8 lg:grid-cols-[minmax(0,26rem)_auto] lg:items-end lg:gap-16">
          <FadeUp immediate delay={textDelay + 0.6}>
            <p className="t-lead text-chalk/78">
              Mármores e granitos que transformam ambientes, valorizam detalhes e dão personalidade ao seu
              projeto.
            </p>
          </FadeUp>
          <FadeUp immediate delay={textDelay + 0.75} className="grid grid-cols-1 gap-3 sm:flex sm:flex-wrap">
            <Magnetic>
              <a href="#orcamento" className="btn btn--light w-full justify-center sm:w-auto">
                Solicitar orçamento <Arrow />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#projetos" className="btn btn--ghost w-full justify-center text-chalk sm:w-auto">
                Explorar projetos
              </a>
            </Magnetic>
          </FadeUp>
        </div>
      </motion.div>

      {/* Indicador de rolagem */}
      <motion.a
        href="#detalhes"
        className="absolute bottom-6 right-[var(--gutter)] z-10 hidden items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-chalk/70 lg:flex"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6 * T, duration: 0.8 }}
      >
        Role<span className="sr-only"> para a próxima seção</span>
        <span aria-hidden className="relative block h-12 w-px overflow-hidden bg-chalk/15">
          <span className="scroll-cue absolute inset-0 bg-chalk" />
        </span>
      </motion.a>

    </section>
  );
}

function StoneReveal({ reduce }: { reduce: boolean }) {
  const isMobile = useMediaQuery("(max-width: 1023px)");
  const T = reduce ? 0 : 1;
  const open = { duration: 1.25 * T, ease: ease.slab };

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Camada 1: ambiente real (vídeo ou foto). Pinta desde o primeiro quadro
          (bom para o LCP) e fica escondido pela capa até a chapa se abrir. */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.16 }}
        animate={{ scale: 1 }}
        transition={{ duration: 3.2 * T, ease: ease.out, delay: 0.2 * T }}
      >
        <HeroMedia isMobile={isMobile} reduce={reduce} />
      </motion.div>
      {!reduce && (
        <motion.div
          aria-hidden
          className="absolute inset-0 bg-basalt"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.01, delay: 1.5 }}
        />
      )}

      {/* Camada 2: a chapa espelhada (bookmatch). Cada metade se abre a partir
          da costura central e depois as duas se afastam como um livro. */}
      <motion.div
        aria-hidden
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden"
        initial={reduce ? { x: "-101%" } : { x: "0%" }}
        animate={{ x: "-101%" }}
        transition={{ duration: 1.35 * T, ease: ease.slab, delay: 1.7 * T }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { clipPath: "inset(0% 0% 0% 100%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ ...open, delay: 0.2 * T }}
        >
          <Media item={hero.slab} sizes="(max-width: 1023px) 50vw, 30vw" hideTag className="absolute inset-0" priority />
          <Polish delay={0.65 * T} reduce={reduce} />
        </motion.div>
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden"
        initial={reduce ? { x: "101%" } : { x: "0%" }}
        animate={{ x: "101%" }}
        transition={{ duration: 1.35 * T, ease: ease.slab, delay: 1.7 * T }}
      >
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { clipPath: "inset(0% 100% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ ...open, delay: 0.2 * T }}
        >
          <Media item={hero.slab} sizes="(max-width: 1023px) 50vw, 30vw" hideTag mirrored className="absolute inset-0" priority />
          <Polish delay={0.65 * T} reduce={reduce} />
        </motion.div>
      </motion.div>

      {/* Costura de luz */}
      {!reduce && (
        <motion.span
          aria-hidden
          className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-chalk"
          initial={{ scaleY: 0, opacity: 1 }}
          animate={{ scaleY: [0, 1, 1], opacity: [1, 1, 0] }}
          transition={{ duration: 1.9, times: [0, 0.25, 1], ease: ease.inout, delay: 0 }}
        />
      )}

      {/* Borda da chapa: lembrança permanente do efeito */}
      <motion.div
        aria-hidden
        className="absolute inset-y-[12%] left-0 hidden w-3 overflow-hidden lg:block"
        initial={reduce ? false : { scaleY: 0 }}
        animate={{ scaleY: 1 }}
        transition={{ duration: 1.2 * T, ease: ease.slab, delay: 2.9 * T }}
      >
        <Media item={hero.slab} sizes="12px" hideTag className="h-full w-full" />
      </motion.div>

      {/* Legenda vertical */}
      <motion.p
        className="absolute bottom-[38%] right-[var(--gutter)] hidden origin-bottom-right translate-y-full -rotate-90 text-[0.66rem] font-semibold uppercase tracking-[0.3em] text-chalk/60 lg:block"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 * T, duration: 0.8 }}
      >
        Pedra natural · Sob medida
      </motion.p>
    </div>
  );
}

/** Véu escuro que recua em diagonal: os veios "aparecem" como num polimento. */
function Polish({ delay, reduce }: { delay: number; reduce: boolean }) {
  if (reduce) return null;
  return (
    <motion.div
      className="absolute inset-0 bg-basalt"
      initial={{ opacity: 0.7, clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)" }}
      animate={{ opacity: 0, clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
      transition={{ duration: 1, ease: ease.out, delay }}
    />
  );
}

function HeroMedia({ isMobile, reduce }: { isMobile: boolean; reduce: boolean }) {
  const v = hero.video;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const item = {
    ...hero.image,
    focus: isMobile ? (hero.image.focusMobile ?? hero.image.focus) : hero.image.focus,
  };

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    // Pausa fora da tela para economizar bateria
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) el.pause();
      else if (!paused) el.play().catch(() => {});
    });
    io.observe(el);
    return () => io.disconnect();
  }, [paused]);

  const showVideo = v && (v.srcDesktop || v.srcMobile) && !reduce && !failed;

  return (
    <>
      <Media item={item} sizes="(max-width: 1023px) 100vw, 60vw" priority className="absolute inset-0 h-full w-full" tagClassName="!bottom-auto top-[calc(var(--header-h)+1rem)] lg:!bottom-6 lg:top-auto lg:left-auto lg:right-24" />
      {showVideo && (
        <>
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={v.poster}
            aria-label={v.alt}
            onError={() => setFailed(true)}
            src={isMobile ? (v.srcMobile ?? v.srcDesktop) : (v.srcDesktop ?? v.srcMobile)}
          />
          <button
            type="button"
            className="absolute bottom-4 right-4 z-10 grid h-11 w-11 place-items-center border border-chalk/30 text-chalk backdrop-blur-sm"
            aria-label={paused ? "Reproduzir vídeo" : "Pausar vídeo"}
            onClick={() => {
              const el = videoRef.current;
              if (!el) return;
              if (el.paused) {
                el.play();
                setPaused(false);
              } else {
                el.pause();
                setPaused(true);
              }
            }}
          >
            {paused ? (
              <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
                <path d="M0 0l12 7-12 7z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
                <path d="M0 0h4v14H0zM8 0h4v14H8z" fill="currentColor" />
              </svg>
            )}
          </button>
        </>
      )}
    </>
  );
}
