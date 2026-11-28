import { Logo } from "../ui/Logo";
import { MaskLines, SectionIndex, Rule } from "../ui/Reveal";
import { Arrow } from "../ui/Magnetic";
import { company, nicotech, isVisible, PREVIEW_MODE } from "@/data/company";
import { waLink, defaultWaMessage } from "@/lib/whatsapp";

/** SEÇÃO 08 — CONTATO E LOCALIZAÇÃO */
export function Contact() {
  const { address: a } = company;
  return (
    <footer id="contato" aria-labelledby="contato-title" className="on-dark relative z-10 bg-basalt pt-[var(--section)] text-chalk">
      <div className="wrap">
        <SectionIndex n="08" label="Contato e localização" />

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MaskLines
              id="contato-title"
              className="t-display"
              lines={["Venha ver", <>a pedra de <em className="text-vein-light">perto.</em></>]}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="btn btn--light">
                Pedir orçamento no WhatsApp <Arrow />
              </a>
              <a href={company.mapsSearch} target="_blank" rel="noopener noreferrer" className="btn btn--ghost text-chalk">
                Como chegar
              </a>
            </div>
          </div>

          <address className="grid gap-8 not-italic sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-2">
            <div>
              <p className="t-eyebrow text-chalk/50">Endereço</p>
              <a href={company.mapsSearch} target="_blank" rel="noopener noreferrer" className="link-line mt-3 inline-block leading-relaxed">
                {a.street}
                <br />
                {a.district}
                <br />
                {a.city} — {a.state} · {a.postalCode}
              </a>
            </div>
            <div>
              <p className="t-eyebrow text-chalk/50">Telefones</p>
              <p className="mt-3 grid gap-1">
                <a href={company.phone.href} className="link-line w-fit py-1">
                  {company.phone.display}
                </a>
                <a href={waLink(defaultWaMessage)} target="_blank" rel="noopener noreferrer" className="link-line w-fit py-1">
                  {company.whatsapp.display} · WhatsApp
                </a>
              </p>
            </div>
            {isVisible(company.hours.verification) && (
              <div>
                <p className="t-eyebrow text-chalk/50">
                  Horários {PREVIEW_MODE && company.hours.verification === "a-validar" && <span className="preview-mark ml-2">a validar</span>}
                </p>
                <dl className="mt-3 grid gap-1">
                  {company.hours.items.map((h) => (
                    <div key={h.days} className="flex gap-3">
                      <dt className="text-chalk/60">{h.days}</dt>
                      <dd>{h.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <div>
              <p className="t-eyebrow text-chalk/50">Redes e e-mail</p>
              <p className="mt-3 grid gap-1">
                <a href={company.instagram.href} target="_blank" rel="noopener noreferrer" className="link-line w-fit py-1">
                  Instagram {company.instagram.handle}
                </a>
                <a href={company.facebook.href} target="_blank" rel="noopener noreferrer" className="link-line w-fit py-1">
                  Facebook
                </a>
                {isVisible(company.email.verification) && (
                  <a href={company.email.href} className="link-line w-fit py-1">
                    {company.email.display}
                  </a>
                )}
              </p>
            </div>
            {isVisible(company.serviceArea.verification) && (
              <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2">
                <p className="t-eyebrow text-chalk/50">
                  Atendimento {PREVIEW_MODE && company.serviceArea.verification === "a-validar" && <span className="preview-mark ml-2">a validar</span>}
                </p>
                <p className="mt-3">{company.serviceArea.text}</p>
              </div>
            )}
          </address>
        </div>

        {/* Assinatura de grande escala */}
        <div className="mt-24 select-none overflow-hidden lg:mt-36" aria-hidden>
          {/* Texto via CSS (decorativo, fora da árvore de acessibilidade) */}
          <div className="font-display text-[clamp(5rem,1rem+21vw,22rem)] leading-[0.78] tracking-[-0.05em] text-chalk/[0.07] before:content-['Parogi']" />
        </div>

        <Rule className="text-chalk" />
        <div className="flex flex-col gap-6 py-8 text-sm text-chalk/55 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-6">
            <Logo tone="light" />
            <span>© {new Date().getFullYear()} {company.name}</span>
          </div>
          <nav aria-label="Links rápidos" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#aplicacoes" className="link-line py-2">Aplicações</a>
            <a href="#materiais" className="link-line py-2">Materiais</a>
            <a href="#projetos" className="link-line py-2">Projetos</a>
            <a href="#orcamento" className="link-line py-2">Orçamento</a>
          </nav>
          <a href={nicotech.href} target="_blank" rel="noopener noreferrer" className="link-line py-2 text-chalk/45">
            Desenvolvido por {nicotech.name}
          </a>
        </div>
      </div>
      {/* Espaço para a barra fixa de CTA no celular */}
      <div className="h-20 lg:hidden" aria-hidden />
    </footer>
  );
}
