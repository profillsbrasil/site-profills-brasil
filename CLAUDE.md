# Profills Brasil: site institucional

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind v4, shadcn/ui, motion, @google/model-viewer, Bun, Vitest. O conteúdo do site é em pt-BR.

## Comandos

- `bun dev` sobe o dev server. O package manager é o Bun (`bun.lock`).
- `bun run test` roda o Vitest em dois projetos. O arquivo `*.node.test.ts` roda em node, e o resto roda em jsdom com Testing Library.
- `bun run tipos` gera o `next-env.d.ts` com `next typegen` e roda `tsc --noEmit`.
- `bun run lint` e `bun run lint:fix` rodam o Oxlint type-aware. Cada regra e o motivo de cada regra desligada estão em `.oxlintrc.json`. Comentário de prosa reprova: passam diretiva, `// WARNING:` de uma linha e TSDoc de API exportada.
- `bun run format` roda o Prettier, que ordena classes Tailwind e imports.
- O lefthook roda oxlint e `prettier --check` nos arquivos staged no commit, e `bun run tipos` seguido de `bun run test` no push.

## Documentação

| O quê                                               | Onde                                                              |
| --------------------------------------------------- | ----------------------------------------------------------------- |
| Termo do domínio (Indicação, Vendedor, Lead)        | `GLOSSARY.md`. Use esses termos em código, teste, issue e doc     |
| Decisão cara de reverter, com alternativa rejeitada | `docs/adr/NNNN-<decisao>.md`. Leia os da área antes de mexer nela |
| Guia operacional (como verificar, como operar)      | `docs/<assunto>.md`, como `docs/indicacao-verificacao.md`         |
| Doc de um domínio só do código                      | Ao lado do código, como `components/modelo3d/DocModelos3d.md`     |
| Marca, público e voz                                | `PRODUCT.md`. Leia antes de qualquer decisão visual               |
| Tokens, componentes visuais e o que o design proíbe | `DESIGN.md`                                                       |
| Spec, plano e trabalho em aberto                    | Issue no GitHub (`docs/agents/issue-tracker.md`), nunca arquivo   |
| Regras para escrever ADR e usar o glossário         | `docs/agents/domain.md`                                           |
| Labels de triagem                                   | `docs/agents/triage-labels.md`                                    |

Mudança de código atualiza no mesmo PR o doc que a descreve.

## Mapa do repositório

```
app/
├── layout.tsx            ← fontes Geist, metadata global, Toaster, MotionProvider, GoogleAnalytics, MetaPixel
├── globals.css           ← tokens do tema (@theme, oklch) e keyframes. Tailwind v4 não tem tailwind.config
├── (site)/               ← páginas com navbar e footer (o layout do grupo injeta a casca)
│   ├── <rota>/_components/  ← componentes privados da rota
│   ├── maquinas/         ← listagem, [slug] (ficha) e embalagem/[tipo] (página por tipo de embalagem)
│   ├── blog/             ← listagem e leitura públicas por lib/blog/leitura.ts; [slug]/[arquivo]/route.ts serve as imagens do armazém
│   ├── politica-de-privacidade/ ← o texto fica em _components/secoes.tsx
│   └── catalogo.pdf/     ← serve o PDF de private/downloads/ sem token (fora do robots)
├── (standalone)/         ← páginas sem navbar nem footer
│   └── admin/            ← admin do blog atrás de login: entrar/, blog/ (lista, novo, [slug], imagens/, assuntos/)
├── api/                  ← handlers dos formulários (zod e e-mail); download/[token] serve o catálogo por JWT
├── llms.txt/, indexnow.txt/, sitemap.ts, robots.ts
proxy.ts                  ← captura ?ref, grava o cookie de Indicação e redireciona para a URL limpa (ADR 0001)

components/
├── AnimatedContainer, entradaTopo ← wrappers de animação usados em todo o site
├── erroDoCampo           ← mensagem de erro de um campo e o aria que a liga a ele
├── ui/                   ← primitivos shadcn (new-york, base stone, ícones lucide)
├── magicui/              ← efeitos Magic UI (registry @magicui no components.json)
├── blog/                 ← ConteudoPost, o renderizador único dos blocos do post (leitura pública e prévia do admin)
├── layout/               ← navbars, footer, grid de fundo e temas por rota (detalhes em Navegação e tema)
├── indicacao/            ← IndicacaoProvider, useContatoComercial, BotaoEspecialista
├── seo/                  ← JsonLd e SchemaDaPagina
└── modelo3d/             ← OptimizedEmbalagem3d e hooks (DocModelos3d.md)

lib/
├── data/                 ← conteúdo estruturado. maquinas/ é a fonte única das máquinas (ADR 0007); contatos.ts, a dos contatos padrão
├── schemas/              ← schemas zod dos formulários, divididos entre client e route.ts; telefone.ts é o telefone de todos
├── emails/<form>/        ← template e envio; _shared/ tem o transporter e o template-engine
├── images/<categoria>/   ← imagens importadas no código
├── blog/                 ← tipos, regras.ts e apresentacao.ts (puros), repositorio.ts (SQL); as portas são admin.ts (escrita) e leitura.ts (publicados)
├── banco/                ← conexão (pg ou PGlite), migrar.mjs e migracoes/*.sql
├── admin/                ← senha.mjs (scrypt) e sessao.ts (JWT no cookie, limite de tentativas)
├── armazem/              ← gravar, ler, listar e apagar imagem: S3 pelas AWS_*, disco em .dados/armazem no bun dev
├── indicacao/, crm/      ← cookie assinado da Indicação e cliente server-only do CRM
├── analytics/            ← eventos de GA4 e Meta
├── seo/                  ← site.ts (URL, nome, CNPJ), metadata.ts, schemas.ts (JSON-LD), llms.ts, indexnow.ts
└── utils/                ← helpers puros

public/                   ← só o que precisa de URL fixa: videos/, embalagens-3d/*.glb, logos, geojson
private/downloads/        ← o catálogo em PDF
tools/oxlint/profills/    ← plugin local do Oxlint (carregamento de imagem, vídeo, 3D, banco)
tools/oxlint/anti-slop/   ← plugin vendorizado. Não edite à mão; origem, desvios e atualização em UPSTREAM.md
tools/imagens/            ← recomprimir.ts, orfas.ts e limites.ts
scripts/                  ← admin-gerar-hash.mjs e banco-migrar.mjs (pre-deploy da Railway)
.dados/                   ← fora do Git: PGlite e imagens do bun dev
```

## Onde colocar cada coisa

| Vou adicionar…             | Vai em…                                                                                                                                                                                                      |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Componente shadcn          | `bunx shadcn@latest add <nome>`, que grava em `components/ui/`                                                                                                                                               |
| Componente Magic UI        | `bunx shadcn@latest add @magicui/<nome>`, que grava em `components/magicui/`                                                                                                                                 |
| Componente de uma rota só  | `app/(site)/<rota>/_components/`                                                                                                                                                                             |
| Componente reutilizável    | Wrapper genérico em `components/`, casca em `components/layout/`                                                                                                                                             |
| Imagem usada em componente | `lib/images/<categoria>/` com import estático, nunca string de path, e `sizes` com a largura real (altura fixa: `sizesPelaAltura`). Antes do commit: `node tools/imagens/recomprimir.ts --aplicar <arquivo>` |
| Asset com URL fixa         | `public/` (og-image, favicon, logo referenciado por URL)                                                                                                                                                     |
| Vídeo                      | `public/videos/`, em trio webm, mp4 e poster webp, com `width` e `height` do arquivo, como `servicos-personalizados/_components/videoServicos.tsx`                                                           |
| Modelo 3D                  | `public/embalagens-3d/*.glb`, abaixo de 2 MB, com entrada em `lib/data/embalagens3d.ts`                                                                                                                      |
| Máquina                    | Arquivo novo em `lib/data/maquinas/<slug>.ts` e entrada no `index.ts`                                                                                                                                        |
| Texto de página            | No componente da rota, em arrays `const` no topo. Lista grande vai em `lib/data/`                                                                                                                            |
| Post do blog               | Pelo admin em `/admin/blog`. O post vive no banco (tabela `blog_posts`)                                                                                                                                      |
| Mudança no banco           | Arquivo novo em `lib/banco/migracoes/` (`NNNN_nome.sql`), só aditivo. Migração aplicada não se edita                                                                                                         |
| Formulário novo            | Schema zod em `lib/schemas/` (telefone por `telefoneSchema`), `app/api/<nome>/route.ts`, template em `lib/emails/<nome>/`, envio por `enviarFormulario` e erros por `ErroDoCampo` com `ariaDoErro`           |
| Helper                     | `lib/utils/`, com teste ao lado                                                                                                                                                                              |
| Rota nova em `app/(site)`  | Entra em `TEMA_POR_ROTA` (`components/layout/temaDoTopo.ts`). Se o fim da página tem cor diferente do topo, entra também em `temaDoPe.ts`                                                                    |

Teste que precisa de node (banco, `jose`, `NextRequest`, `fetch`, disco) termina em `.node.test.ts`. O nome escolhe o projeto do Vitest.

## Armadilhas

### Produção

- Produção roda na Railway (projeto `site-profills-brasil`, serviço `site`, `next start` atrás de proxy, deploy a cada push na `main`). As migrações rodam no pre-deploy com `node scripts/banco-migrar.mjs`, configurado no serviço e não no repo.
- Em route handler, o `request.url` traz o host interno (`localhost:8080`). Redirect usa `Location` relativo, e URL absoluta sai de `SITE_URL`.
- O `profills.com` sem `www` aponta para a Vercel, que só redireciona para o `www`. A KingHost não tem ALIAS para a raiz.
- `.env.example` lista as env vars. Sem `.env` local, as rotas de e-mail e de download falham, e isso não é bug do seu código.

### Interface

- Toda animação nova respeita `useMovimentoReduzido` (`lib/utils/`), com fallback estático.
- `loading.tsx` só em rota que espera o banco. Em página estática ele esconde o HTML pronto atrás do spinner.
- O tema é light único, com seções dark (`bg-secondary`). Não há toggle.
- Navegação e tema. `components/layout/navegacao.ts` é a fonte única dos itens das navbars. Abaixo de 1024 px a navegação é a barra de abas de 64 px no pé e a faixa do logo de 48 px no topo, que recolhe ao rolar. O `globals.css` dá ao body a folga do pé. Elemento sticky no topo do celular usa `top-(--topo-celular)`, que vira 0 com a faixa recolhida. O footer sai navy ou claro conforme `temaDoPe.ts`.
- UI SDK (`@ui-sdk/react`, `@ui-sdk/core`) está em beta. A API sai da skill `ui-sdk`, de `node_modules/@ui-sdk/react/docs/llms.txt` e dos `.d.ts` instalados, nunca de memória. O `@layer ui-sdk;` no topo do `globals.css` deixa as classes do site vencerem o CSS que ela injeta.

### Contato e Indicação

- Contato comercial (telefone, WhatsApp, e-mail de vendas) vem de `useContatoComercial()` no client ou de `CONTATO_PADRAO` no servidor, porque a Indicação (`?ref=`) troca esses valores por visitante. Suporte, Compras e JSON-LD usam sempre `CONTATO_PADRAO`.
- Eventos de Indicação só saem de `lib/analytics/`, e só com o código do Vendedor, nunca dado pessoal. Nomes e parâmetros são contrato com o admin do GA4 (dimensões `codigo_vendedor`, `formulario`).
- Verificar analytics em produção exige navegador comum. O Pixel descarta browser automatizado, o GA4 o exclui como bot, e o Brave bloqueia o `gtag.js`. Detalhes em `docs/indicacao-verificacao.md`.

### Máquinas

- A ficha copia o texto do Catálogo 2026 sem inventar valor. Campo que o catálogo não tem fica fora de `specsMaquina` e `specsEmbalagem`, e a capacidade sai como "até X".
- O slug de máquina publicada não muda. A URL está indexada e os posts do blog guardam o slug (ADR 0007).
- A página por embalagem só existe para tipo com duas máquinas ou mais. Famílias e textos vivem em `lib/data/maquinas/familias.ts`.

### SEO

- Robô de busca e assistente de IA leem o HTML servido, sem JavaScript. Número animado sai do servidor com o valor final (`NumberTicker`), resposta de FAQ em accordion usa `forceMount`, e dado que a página promete (capacidade, nome de cliente) existe em texto, não só em `alt` ou JSON-LD.
- Imagem com legenda ou título ao lado fica com `alt=''` de propósito.
- No sitemap só o post do blog leva `lastModified`, que vem do banco. Data gerada a cada pedido faz o buscador ignorar todas. `priority` e `changefreq` não voltam.
- `lib/seo/site.ts` é a fonte única de URL, nome, CNPJ e razão social, para o rodapé e para o JSON-LD.

### Blog, banco e admin

- Sem `DATABASE_URL`, o `bun dev` abre um PGlite em `.dados/pglite` e migra sozinho. Apagar a pasta volta aos posts que as migrações gravam. Fora do `bun dev`, a falta de `DATABASE_URL` é erro na primeira consulta. O build nunca consulta o banco (ADR 0003, ADR 0006).
- Com `DATABASE_URL` no `.env` local, o admin do `bun dev` grava nesse banco. Nunca ponha ali a URL de produção.
- Teste de banco usa `abrirPglite()` em memória.
- O login do admin pede `ADMIN_USUARIO`, `ADMIN_SENHA_HASH` (de `node scripts/admin-gerar-hash.mjs > arquivo`) e `ADMIN_SESSAO_SEGREDO`. Faltando um, o login fica fechado (ADR 0004). Para testar a UI local sem senha: `ADMIN_DEV_SEM_LOGIN=1 bun dev` sem `DATABASE_URL`.
- Mais de 10 tentativas de login em 15 minutos fecham o login para todos. Para destravar antes, apague a linha `global` de `admin_tentativas_login`.
- Toda página, action e route handler do admin abre por `abrirAdminBlog()`. O cookie `admin_sessao` é `sameSite: strict` em `path: /admin`, então um link de fora chega sem cookie e cai no login.
- Post só fica no ar com título, resumo, capa e um bloco com conteúdo (`conferirPublicacao` em `lib/blog/regras.ts`).
- As imagens do blog vivem no bucket privado da Railway e saem por `GET /blog/<slug>/<arquivo>`, nunca de `public/`. O nome leva o hash do conteúdo, e o cache é `immutable`. Sem `AWS_*`, o `bun dev` grava em `.dados/armazem`, e produção devolve erro de configuração no upload e 503 na leitura (ADR 0005).
- `lib/images/blog/` guarda os sketches do fundo do blog, nunca capa de post.

## Agent skills

### Issue tracker

As issues ficam no GitHub deste repo, pelo `gh`. Ver `docs/agents/issue-tracker.md`.

### Triage labels

Cinco labels de triagem com o nome padrão (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`). Ver `docs/agents/triage-labels.md`.

### Domain docs

Contexto único: `GLOSSARY.md` e `docs/adr/` na raiz. Ver `docs/agents/domain.md`.
