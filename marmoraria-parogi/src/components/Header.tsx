"use client";

import { AnimatePresence, motion, useScroll, useSpring, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./ui/Logo";
import { company } from "@/data/company";
import { waLink, defaultWaMessage } from "@/lib/whatsapp";
import { ease } from "@/lib/motion";

const nav = [
  { href: "#detalhes", label: "A Parogi" },
  { href: "#aplicacoes", label: "Aplicações" },
  { href: "#materiais", label: "Materiais" },
  { href: "#projetos", label: "Projetos" },
  { href: "#processo", label: "Processo" },
  { href: "#contato", label: "Contato" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menu: trava rolagem, Esc fecha, foco preso e devolvido ao botão
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const els = [...menuRef.current.querySelectorAll<HTMLElement>("a,button")];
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
    const toggle = toggleRef.current;
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [open]);

  const dark = !scrolled && !open; // sobre a hero escura

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-chalk focus:px-4 focus:py-3 focus:text-graphite"
      >
        Pular para o conteúdo
      </a>

      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-vein"
        style={{ scaleX: progress }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,border-color] duration-500 ${
          dark
            ? "text-chalk on-dark"
            : "border-b border-line bg-mineral/92 text-graphite backdrop-blur-md"
        } ${open ? "!bg-transparent !border-transparent text-chalk on-dark" : ""}`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <a href="#topo" className="relative z-10 -my-2 py-2" title="Voltar ao início">
            <Logo tone={dark || open ? "light" : "dark"} />
          </a>

          <nav aria-label="Principal" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-[0.78rem] font-medium uppercase tracking-[0.16em]">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="link-line py-3">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn hidden min-h-11 px-5 sm:inline-flex ${dark ? "btn--light" : ""}`}
            >
              Orçamento
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="grid h-11 w-11 place-items-center lg:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-3 w-6" aria-hidden>
                <span
                  className={`absolute left-0 h-px w-6 bg-current transition-transform duration-500 ${
                    open ? "top-1.5 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-px bg-current transition-all duration-500 ${
                    open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="on-dark fixed inset-0 z-40 flex flex-col bg-basalt text-chalk lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: ease.slab }}
          >
            <nav aria-label="Menu móvel" className="wrap flex flex-1 flex-col justify-end pb-6 pt-[calc(var(--header-h)+2rem)]">
              <ul className="border-t border-line-inv">
                {nav.map((n, i) => (
                  <li key={n.href} className="border-b border-line-inv">
                    <motion.a
                      href={n.href}
                      onClick={() => setOpen(false)}
                      className="flex min-h-14 items-baseline justify-between py-3"
                      initial={reduce ? false : { opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, ease: ease.out, delay: 0.25 + i * 0.05 }}
                    >
                      <span className="t-h3">{n.label}</span>
                      <span className="t-num text-sm text-vein-light">0{i + 2}</span>
                    </motion.a>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid gap-3 text-sm text-chalk/70">
                <a href={company.phone.href} className="min-h-11 py-2">
                  {company.phone.display}
                </a>
                <span>
                  {company.address.street} · {company.address.city} — {company.address.state}
                </span>
              </div>
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--light mt-6 w-full justify-center"
              >
                Pedir orçamento no WhatsApp
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
