# Auditoria de imagens, vídeos e dados — Marmoraria Parogi

Última atualização: 28/11/2026 · Responsável: NicoTech

> Regra do projeto: só entram no site fotos e vídeos **da própria Parogi**, obtidos de forma
> autorizada, salvos localmente (sem hotlink) e registrados nesta tabela. Nada de imagens de IA,
> bancos de imagem como portfólio, fotos de outras marmorarias ou comparações artificiais.

---

## 1. Situação atual

**Nenhuma foto ou vídeo real foi coletado até agora.** O site está pronto para recebê-los. Enquanto
isso, cada espaço mostra uma **textura ilustrativa neutra**, gerada por código (ver seção 4), com a
etiqueta "Foto Parogi pendente" no modo prévia.

### Por que a coleta automática não foi possível

| Fonte | Tentativa | Resultado |
|---|---|---|
| Instagram `@marmorariaparogi` | Acesso pelo ambiente de desenvolvimento | Perfil atrás de login. Não fazemos login, raspagem nem contorno de restrições. **Nenhum material coletado.** |
| Google Empresas (`share.google/ZYhibyk3dxdMwpQwg`) | Acesso direto | O link redireciona para o Google Maps, que não pode ser lido de forma automatizada aqui. **Nenhuma foto, avaliação ou horário coletado.** |
| Site `parogi.com.br` / `www.parogi.com.br` | Acesso HTTPS | O domínio aponta para hospedagem compartilhada com **certificado SSL de outro nome** (`*.websiteseguro.com`). O navegador mostra erro de segurança, então o site está, na prática, fora do ar. **Oportunidade comercial: publicar o novo site nesse domínio.** |
| Diretórios (Solutudo, Planeta Brasileiro) | Acesso direto | Bloqueados por proteção anti-robô (Cloudflare). Dados obtidos via resultados de busca. |
| Claude in Chrome | Não disponível nesta sessão (ambiente em nuvem, sem navegador autenticado do usuário). | — |

---

## 2. Pesquisa de dados comerciais

| Dado | Valor usado | Fontes | Situação |
|---|---|---|---|
| Nome | Marmoraria Parogi | Facebook oficial, Yelp, Solutudo | Confirmado |
| Endereço | Rua Alexandre Marion, 610 · Vila Doze de Setembro I · Jaguariúna-SP · 13820-000 | Yelp, Solutudo | Confirmado (há divergência "Rua" × "Avenida" em um diretório) |
| Telefone | (19) 3837-2401 | Yelp, Facebook | Confirmado |
| WhatsApp | (19) 97413-5019 · `wa.me/5519974135019` | Facebook oficial | Confirmado em fonte; testar o envio com a empresa |
| E-mail | contato@parogi.com.br | Facebook oficial | **A validar**: o domínio está com problema de SSL e o e-mail pode não funcionar |
| Horário | Seg–sex 7h30–18h · Sáb 8h–12h | Um diretório, dado com ~6 anos | **A validar**: fora dos dados estruturados até confirmação |
| Região de atendimento | "Jaguariúna e região" | Nenhuma fonte | **A validar** |
| Nota e número de avaliações no Google | Não exibidos | Não acessível | **Pendente**: o site só mostra um link para o perfil |
| Serviços (bancadas, ilhas, banheiros, escadas, soleiras, personalizados) | Lista típica do segmento | Nenhuma fonte específica | **A validar**: aparecem só no modo prévia |
| Materiais | Mármores e granitos | Nome empresarial "Parogi Comércio de Mármores e Granitos" + diretórios | Confirmado |
| Materiais | Quartzos e quartzitos | Nenhuma fonte | **A validar**: aparecem só no modo prévia |
| Logotipo e cores da marca | — | Não acessível | **Pendente**: assinatura tipográfica provisória |

Atenção: existe outra empresa registrada no mesmo número, "Parogi Comércio de Mármores e Granitos Ltda"
(CNPJ 13.594.721/0001-19), em **Av.** Alexandre Marion, 610, bairro Laércio Finotelli, CEP 13912-590,
tel. (19) 3837-4866 / 3837-1780. Confirmar com a Parogi qual razão social, CEP e telefone usar.

---

## 3. Registro de materiais visuais

Preencha uma linha para cada arquivo recebido. Situação da autorização: `autorizado por escrito`,
`publicado pela própria empresa (confirmar uso)`, `terceiro: pedir autorização`, `descartado`.

| Arquivo | URL de origem | Plataforma | Categoria | Resolução | Autoria | Autorização | Seção do site | Motivo de descarte |
|---|---|---|---|---|---|---|---|---|
| _(nenhum ainda)_ | | | | | | | | |

### Lista de pedidos à Parogi (meta, não exigência)

- [ ] Logotipo original em vetor (SVG, AI, PDF ou EPS) e versão para fundo escuro
- [ ] 3 fotos panorâmicas de alta qualidade para a hero (ambiente pronto, bem iluminado)
- [ ] 1 foto em close de uma chapa (para o efeito Stone Reveal) em alta resolução
- [ ] 15 a 25 fotos de projetos executados (cozinhas, ilhas, banheiros, escadas, áreas gourmet…)
- [ ] 6 a 10 fotos de detalhes: bordas, recortes, veios, texturas
- [ ] 3 a 5 vídeos originais (instalação, ambiente pronto, chapas, produção) **sem marca-d'água de app**
- [ ] Fotos da fachada, do pátio de chapas e da equipe
- [ ] Autorização por escrito para uso no site (pode ser por WhatsApp)
- [ ] Nome comercial das pedras que aparecem em cada foto (só se tiverem certeza)

---

## 4. Texturas ilustrativas (provisórias)

| Arquivo | Origem | Uso | Observação |
|---|---|---|---|
| `public/images/placeholders/light.webp` | Gerada por `scripts/make-placeholders.mjs` (ruído SVG procedural) | Espaços sem foto | **Não é fotografia e não representa nenhuma pedra comercial.** Substituir. |
| `public/images/placeholders/dark.webp` | Idem | Idem | Idem |
| `public/images/placeholders/warm.webp` | Idem | Idem | Idem |

Essas texturas existem só para a apresentação da estrutura do site ao cliente e somem
automaticamente quando `src` é preenchido em `src/data/*.ts`.
