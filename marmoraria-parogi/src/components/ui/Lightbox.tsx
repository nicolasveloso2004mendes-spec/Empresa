"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Media } from "./Media";
import type { MediaItem, VideoItem } from "@/data/media";
import { ease } from "@/lib/motion";

export type Slide = { image: MediaItem; caption: string; video?: VideoItem };

/**
 * Lightbox acessível:
 *  - role="dialog" + aria-modal, foco preso e devolvido ao gatilho;
 *  - Esc fecha, ← → navegam, gesto de arrastar no celular;
 *  - `zoomable`: clique/toque amplia 2,2× e o ponto de ampliação segue o cursor/dedo,
 *    para ver veios e detalhes;
 *  - vídeo só toca sob demanda e um por vez (pausa ao trocar/fechar).
 */
export function Lightbox({
  slides,
  index,
  onClose,
  onIndex,
  zoomable = false,
  label = "Galeria",
}: {
  slides: Slide[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  zoomable?: boolean;
  label?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const [dir, setDir] = useState(1);
  const startX = useRef<number | null>(null);
  const open = index !== null;
  const count = slides.length;

  const go = useCallback(
    (d: number) => {
      if (index === null) return;
      setDir(d);
      setZoom(false);
      onIndex((index + d + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const trigger = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    ref.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight" && count > 1) go(1);
      else if (e.key === "ArrowLeft" && count > 1) go(-1);
      else if (e.key === "Tab" && ref.current) {
        const els = [...ref.current.querySelectorAll<HTMLElement>("button,a,video[controls]")];
        if (!els.length) return;
        const a = els[0];
        const z = els[els.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      trigger?.focus?.();
    };
  }, [open, onClose, go, count]);

  if (typeof document === "undefined") return null;
  const slide = index !== null ? slides[index] : null;
  const hasVideo = !!slide?.video && !!(slide.video.srcDesktop || slide.video.srcMobile);

  return createPortal(
    <AnimatePresence>
      {open && slide && (
        <motion.div
          ref={ref}
          role="dialog"
          aria-modal="true"
          aria-label={`${label}: ${slide.caption}`}
          className="on-dark fixed inset-0 z-[80] flex flex-col bg-basalt/97 text-chalk"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="wrap flex h-16 shrink-0 items-center justify-between">
            <p className="t-eyebrow text-chalk/70" aria-live="polite">
              <span className="t-num mr-3 text-vein-light">
                {String(index! + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              {slide.caption}
            </p>
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              className="grid h-11 w-11 place-items-center"
              aria-label="Fechar"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>

          <div
            className="relative flex-1 touch-pan-y overflow-hidden"
            onPointerDown={(e) => {
              if (!zoom) startX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (startX.current === null) return;
              const dx = e.clientX - startX.current;
              startX.current = null;
              if (Math.abs(dx) > 50 && count > 1) go(dx < 0 ? 1 : -1);
            }}
          >
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={index}
                custom={dir}
                className="absolute inset-0 flex items-center justify-center px-[var(--gutter)] pb-4"
                initial={reduce ? { opacity: 0 } : { opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.6, ease: ease.out }}
              >
                {hasVideo ? (
                  <video
                    className="max-h-full max-w-full"
                    controls
                    playsInline
                    preload="none"
                    poster={slide.video!.poster}
                    aria-label={slide.video!.alt}
                  >
                    {slide.video!.srcMobile && <source src={slide.video!.srcMobile} media="(max-width: 767px)" />}
                    <source src={slide.video!.srcDesktop ?? slide.video!.srcMobile} />
                  </video>
                ) : (
                  <div
                    className={`relative w-full overflow-hidden ${
                      zoomable ? (zoom ? "cursor-zoom-out" : "cursor-zoom-in") : ""
                    }`}
                    style={{
                      aspectRatio: String(slide.image.ratio),
                      maxHeight: "100%",
                      maxWidth: `min(100%, calc((100svh - 10rem) * ${slide.image.ratio.toFixed(3)}))`,
                    }}
                    onClick={(e) => {
                      if (!zoomable) return;
                      const r = e.currentTarget.getBoundingClientRect();
                      setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
                      setZoom((z) => !z);
                    }}
                    onPointerMove={(e) => {
                      if (!zoom) return;
                      const r = e.currentTarget.getBoundingClientRect();
                      setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
                    }}
                  >
                    <div
                      className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: zoom ? "scale(2.2)" : "scale(1)", transformOrigin: origin }}
                    >
                      <Media item={slide.image} sizes="100vw" className="h-full w-full" />
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="wrap flex h-20 shrink-0 items-center justify-between gap-4">
            {zoomable ? (
              <button
                type="button"
                className="btn btn--ghost min-h-11 px-4 text-chalk"
                onClick={() => setZoom((z) => !z)}
                aria-pressed={zoom}
              >
                {zoom ? "Reduzir" : "Ampliar textura"}
              </button>
            ) : (
              <span className="text-xs text-chalk/45">Arraste ou use as setas</span>
            )}
            {count > 1 && (
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} className="grid h-12 w-12 place-items-center border border-line-inv" aria-label="Anterior">
                  <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden className="rotate-180">
                    <path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" fill="none" />
                  </svg>
                </button>
                <button type="button" onClick={() => go(1)} className="grid h-12 w-12 place-items-center border border-line-inv" aria-label="Próxima">
                  <svg width="18" height="10" viewBox="0 0 18 10" aria-hidden>
                    <path d="M0 5h16.5M12.5 1l4 4-4 4" stroke="currentColor" strokeWidth="1.3" fill="none" />
                  </svg>
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
