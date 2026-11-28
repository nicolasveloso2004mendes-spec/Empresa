# Marmoraria Parogi — site

Experiência digital da Marmoraria Parogi (Jaguariúna-SP), desenvolvida pela NicoTech.
Conceito: **a natureza esculpida em arquitetura**.

Next.js 15 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Sharp · FFmpeg

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint
```

## Antes de publicar: modo prévia

`src/data/company.ts` → `PREVIEW_MODE = true` (padrão). Nesse modo:

- serviços, materiais, horários e região **ainda não validados** aparecem com a marca "a validar";
- espaços sem foto real mostram "Foto Parogi pendente";
- o site fica com `noindex` e `robots.txt` bloqueando buscadores.

Depois de validar tudo com a Parogi: marque cada item como `"confirmado-fonte"` (ou remova-o),
preencha as fotos e troque para `PREVIEW_MODE = false`. Itens ainda "a-validar" somem sozinhos.

## Onde editar

| O quê | Arquivo |
|---|---|
| Endereço, telefones, WhatsApp, horários, nota do Google | `src/data/company.ts` |
| Serviços e mensagens de WhatsApp por serviço | `src/data/services.ts` |
| Materiais do showroom | `src/data/materials.ts` |
| Portfólio, fotos da hero e dos detalhes | `src/data/projects.ts` |
| Logotipo | `src/components/ui/Logo.tsx` (constante `LOGO`) |
| Cores, tipografia, espaçamentos, curvas de animação | `src/app/globals.css` (bloco `:root`) |
| Registro de origem/autorização de cada imagem | `src/data/image-audit.md` |

## Fluxo de fotos e vídeos reais

1. Coloque os originais autorizados em `assets-src/images/<categoria>/`
   (`brand`, `hero`, `projects`, `materials`, `company`, `details`) e os vídeos em `assets-src/videos/`.
2. Rode:
   ```bash
   npm run assets:images            # WebP + AVIF até 2400 px, cor preservada
   npm run assets:images -- --normalize   # com correção leve de luz
   npm run assets:videos            # MP4 1080/720 sem áudio + posters WebP
   ```
3. O script imprime largura, altura e `ratio`. Preencha em `src/data/*.ts`, por exemplo:
   ```ts
   image: { src: "/images/projects/cozinha-01.webp", alt: "Bancada em granito com cuba esculpida", ratio: 1.5, tone: "light" }
   ```
4. Registre cada arquivo em `src/data/image-audit.md`.

**Vídeo da hero (8 a 15 s):** crie `assets-src/videos/hero-sequence.txt` com uma linha por trecho
(`arquivo.mp4 inicio duracao`) na ordem: veios → bancada → acabamento → ambiente → instalação → projeto final.
`npm run assets:videos` corta, une com fade curto e gera as versões desktop, 720p e vertical para celular.
Depois preencha `hero.video` em `src/data/projects.ts`. Os originais em `assets-src/` nunca são alterados.

## Estrutura

```
src/app/            layout (fontes, SEO, JSON-LD), página, sitemap, robots, OG image
src/components/     Header, MobileCta, sections/ (8 seções), ui/ (Media, Reveal, Lightbox, Magnetic, Logo)
src/data/           dados editáveis + image-audit.md
src/lib/            WhatsApp, curvas de animação, media query
scripts/            otimização de imagens/vídeos e texturas provisórias
public/images/      saídas otimizadas · public/videos/ · public/posters/
```

## Deploy (Vercel)

1. Importe o repositório na Vercel com **Root Directory = `marmoraria-parogi`**.
2. Nenhuma variável de ambiente é necessária (o formulário envia direto ao WhatsApp, sem backend).
3. Ajuste `company.siteUrl` em `src/data/company.ts` para o domínio final.
4. Domínio: `parogi.com.br` hoje responde com certificado SSL de outro nome. Aponte o DNS para a
   Vercel (registro A `76.76.21.21` e CNAME `www` → `cname.vercel-dns.com`) e o HTTPS é emitido automaticamente.
5. Atualize o link do site no Perfil da Empresa no Google.

Cabeçalhos de segurança (CSP, HSTS, nosniff, Referrer-Policy, Permissions-Policy, frame-ancestors) em `next.config.ts`.
