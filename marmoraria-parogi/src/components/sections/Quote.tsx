"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type FormEvent } from "react";
import { MaskLines, SectionIndex, FadeUp } from "../ui/Reveal";
import { Arrow, Magnetic } from "../ui/Magnetic";
import { services } from "@/data/services";
import { materials } from "@/data/materials";
import { company, isVisible } from "@/data/company";
import { waLink } from "@/lib/whatsapp";
import { ease } from "@/lib/motion";

/**
 * SEÇÃO 07 — ORÇAMENTO PERSONALIZADO
 * Sem backend: os dados são organizados e enviados ao WhatsApp comercial.
 * Validação no blur, erro some ao corrigir, foco vai ao primeiro campo inválido.
 * Sem cálculo de preço. Medidas são opcionais.
 */

const NO_MATERIAL = "Ainda não escolhi o material";
const ambientes = ["Cozinha", "Área gourmet", "Banheiro", "Lavabo", "Escada", "Área externa", "Ambiente comercial", "Outro"];

type Data = {
  nome: string;
  cidade: string;
  ambiente: string;
  servico: string;
  material: string;
  medidas: string;
  detalhes: string;
  empresa: string; // honeypot
};
type Errors = Partial<Record<keyof Data, string>>;

const empty: Data = { nome: "", cidade: "", ambiente: "", servico: "", material: "", medidas: "", detalhes: "", empresa: "" };

function validate(d: Data): Errors {
  const e: Errors = {};
  if (d.nome.trim().length < 2) e.nome = "Informe seu nome para sabermos como chamar você.";
  if (d.cidade.trim().length < 2) e.cidade = "Informe a cidade da obra.";
  if (!d.ambiente) e.ambiente = "Escolha o tipo de ambiente.";
  if (!d.servico) e.servico = "Escolha o serviço desejado.";
  if (d.detalhes.trim().length < 10) e.detalhes = "Conte um pouco do projeto (pelo menos 10 caracteres).";
  return e;
}

export function buildMessage(d: Data) {
  return [
    "Olá! Conheci a Marmoraria Parogi pelo site e gostaria de solicitar um orçamento.",
    "",
    `Nome: ${d.nome.trim()}`,
    `Cidade: ${d.cidade.trim()}`,
    `Ambiente: ${d.ambiente}`,
    `Serviço: ${d.servico}`,
    `Material: ${d.material || NO_MATERIAL}`,
    `Medidas aproximadas: ${d.medidas.trim() || "Não informadas"}`,
    `Detalhes do projeto: ${d.detalhes.trim()}`,
  ].join("\n");
}

export function Quote() {
  const [data, setData] = useState<Data>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Data, boolean>>>({});
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const serviceOptions = [...services.filter((s) => isVisible(s.verification)).map((s) => s.title), "Outro"];
  const materialOptions = [NO_MATERIAL, ...materials.filter((m) => isVisible(m.verification)).map((m) => m.name)];

  const set = (k: keyof Data, v: string) => {
    const next = { ...data, [k]: v };
    setData(next);
    if (errors[k]) setErrors((e) => ({ ...e, [k]: validate(next)[k] }));
  };
  const blur = (k: keyof Data) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((e) => ({ ...e, [k]: validate(data)[k] }));
  };

  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (data.empresa) return; // bot
    const e = validate(data);
    setErrors(e);
    setTouched({ nome: true, cidade: true, ambiente: true, servico: true, detalhes: true });
    const first = (Object.keys(e) as (keyof Data)[])[0];
    if (first) {
      document.getElementById(`q-${first}`)?.focus();
      return;
    }
    const url = waLink(buildMessage(data));
    setSentUrl(url);
    // Sem "noopener" nas features: com ele, window.open sempre retorna null
    // e não daria para detectar bloqueio de pop-up. Cortamos o opener manualmente.
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else window.location.href = url;
  };

  const err = (k: keyof Data) => (touched[k] ? errors[k] : undefined);

  return (
    <section id="orcamento" aria-labelledby="orcamento-title" className="on-dark section relative z-10 bg-graphite text-chalk">
      <div className="wrap grid gap-16 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <SectionIndex n="07" label="Orçamento" />
          <MaskLines
            id="orcamento-title"
            className="t-h2 mt-14 lg:mt-20"
            lines={["Seu próximo", "projeto começa", <><em className="text-vein-light">aqui.</em></>]}
          />
          <FadeUp className="mt-10 max-w-sm space-y-4 text-chalk/65">
            <p>Preencha o essencial. Ao enviar, a conversa abre no WhatsApp da Parogi com tudo organizado.</p>
            <p className="border-l border-vein-light pl-4 text-chalk/80">
              Plantas, fotos do ambiente e referências podem ser enviadas direto na conversa do WhatsApp.
            </p>
            <p className="text-sm">
              Prefere ligar? <a href={company.phone.href} className="link-line text-chalk">{company.phone.display}</a>
            </p>
          </FadeUp>
        </div>

        <div className="lg:col-span-6 lg:col-start-7 lg:pt-28">
          <form noValidate onSubmit={submit} className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
            <Field id="nome" label="Nome" error={err("nome")} required>
              <input id="q-nome" name="nome" autoComplete="name" value={data.nome} onChange={(e) => set("nome", e.target.value)} onBlur={() => blur("nome")} aria-invalid={!!err("nome")} aria-describedby={err("nome") ? "q-nome-err" : undefined} required />
            </Field>
            <Field id="cidade" label="Cidade" error={err("cidade")} required>
              <input id="q-cidade" name="cidade" autoComplete="address-level2" placeholder="Ex.: Jaguariúna" value={data.cidade} onChange={(e) => set("cidade", e.target.value)} onBlur={() => blur("cidade")} aria-invalid={!!err("cidade")} aria-describedby={err("cidade") ? "q-cidade-err" : undefined} required />
            </Field>
            <Field id="ambiente" label="Tipo de ambiente" error={err("ambiente")} required>
              <select id="q-ambiente" name="ambiente" value={data.ambiente} onChange={(e) => set("ambiente", e.target.value)} onBlur={() => blur("ambiente")} aria-invalid={!!err("ambiente")} aria-describedby={err("ambiente") ? "q-ambiente-err" : undefined} required>
                <option value="" disabled>Selecione</option>
                {ambientes.map((a) => <option key={a}>{a}</option>)}
              </select>
            </Field>
            <Field id="servico" label="Serviço desejado" error={err("servico")} required>
              <select id="q-servico" name="servico" value={data.servico} onChange={(e) => set("servico", e.target.value)} onBlur={() => blur("servico")} aria-invalid={!!err("servico")} aria-describedby={err("servico") ? "q-servico-err" : undefined} required>
                <option value="" disabled>Selecione</option>
                {serviceOptions.map((s) => <option key={s}>{s}</option>)}
              </select>
            </Field>
            <Field id="material" label="Material de interesse" hint="opcional">
              <select id="q-material" name="material" value={data.material} onChange={(e) => set("material", e.target.value)}>
                <option value="">Selecione</option>
                {materialOptions.map((m) => <option key={m}>{m}</option>)}
              </select>
            </Field>
            <Field id="medidas" label="Medidas aproximadas" hint="opcional">
              <input id="q-medidas" name="medidas" placeholder="Ex.: bancada de 2,4 m" value={data.medidas} onChange={(e) => set("medidas", e.target.value)} />
            </Field>
            <Field id="detalhes" label="Descrição do projeto" error={err("detalhes")} required className="sm:col-span-2">
              <textarea id="q-detalhes" name="detalhes" rows={4} placeholder="O que você imagina para o ambiente?" value={data.detalhes} onChange={(e) => set("detalhes", e.target.value)} onBlur={() => blur("detalhes")} aria-invalid={!!err("detalhes")} aria-describedby={err("detalhes") ? "q-detalhes-err" : undefined} required />
            </Field>

            {/* Honeypot anti-spam: invisível para pessoas */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label htmlFor="q-empresa">Não preencha</label>
              <input id="q-empresa" name="empresa" tabIndex={-1} autoComplete="off" value={data.empresa} onChange={(e) => set("empresa", e.target.value)} />
            </div>

            <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-chalk/50">* Campos obrigatórios. Nenhum dado fica salvo neste site.</p>
              <Magnetic>
                <button type="submit" className="btn btn--light w-full justify-center sm:w-auto">
                  Enviar pelo WhatsApp <Arrow />
                </button>
              </Magnetic>
            </div>

            <AnimatePresence>
              {sentUrl && (
                <motion.p
                  role="status"
                  className="border-t border-line-inv pt-5 text-sm text-chalk/75 sm:col-span-2"
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: ease.out }}
                >
                  Abrimos o WhatsApp com a sua mensagem. Se a conversa não abriu,{" "}
                  <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link-line text-chalk">
                    toque aqui para abrir
                  </a>
                  .
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  required,
  className = "",
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`field ${className}`} data-invalid={!!error}>
      <label htmlFor={`q-${id}`}>
        {label}
        {required && <span aria-hidden className="text-vein-light"> *</span>}
        {hint && <span className="ml-2 normal-case tracking-normal text-chalk/65">({hint})</span>}
      </label>
      {children}
      {error && (
        <p id={`q-${id}-err`} className="error">
          {error}
        </p>
      )}
    </div>
  );
}
