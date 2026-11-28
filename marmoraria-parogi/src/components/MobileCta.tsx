"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { company } from "@/data/company";
import { waLink, defaultWaMessage } from "@/lib/whatsapp";
import { ease } from "@/lib/motion";

/**
 * Barra fixa de CTA no celular (alcance do polegar).
 * Aparece depois da hero e some quando o formulário de orçamento está na tela.
 */
export function MobileCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById("orcamento");
    let formVisible = false;
    const io = form
      ? new IntersectionObserver(([e]) => {
          formVisible = e.isIntersecting;
          update();
        }, { threshold: 0.15 })
      : null;
    if (form && io) io.observe(form);
    function update() {
      setShow(window.scrollY > window.innerHeight * 0.85 && !formVisible);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      io?.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[auto_1fr] gap-2 border-t border-line bg-mineral/95 p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.5, ease: ease.out }}
        >
          <a
            href={company.phone.href}
            className="grid h-12 w-12 place-items-center border border-graphite/25 text-graphite"
            aria-label={`Ligar para ${company.phone.display}`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden>
              <path d="M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z" />
            </svg>
          </a>
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn h-12 min-h-12 justify-center px-4"
          >
            Orçamento no WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
