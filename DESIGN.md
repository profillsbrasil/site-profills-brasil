---
name: Profills Brasil
description: Site institucional de máquinas envasadoras — navy blueprint industrial
colors:
  navy-base: 'oklch(0.2084 0.0417 266.3592)'
  navy-faixa: 'oklch(0.2503 0.0417 266.3592)'
  navy-card: 'oklch(0.2503 0.0417 266.3592)'
  navy-muted: 'oklch(0.2734 0.0428 266.3592)'
  navy-recuo: 'rgba(15, 23, 42, 0.6)'
  azul-acao: 'oklch(0.6207 0.1894 259.9358)'
  azul-claro-texto: 'oklch(0.8206 0.0417 262)'
  tracejado: 'rgba(148, 178, 235, 0.3)'
  tracejado-sutil: 'rgba(148, 178, 235, 0.22)'
  branco: '#ffffff'
  tinta-clara: 'oklch(0.2138 0.0019 286.2347)'
typography:
  display:
    fontFamily: 'Geist Sans, ui-sans-serif, system-ui'
    fontSize: 'clamp(1.9rem, 3.9vw, 3.5rem)'
    fontWeight: 800
    lineHeight: 1.06
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Geist Sans, ui-sans-serif, system-ui'
    fontSize: '1.875rem'
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: 'Geist Sans, ui-sans-serif, system-ui'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.625
  data:
    fontFamily: 'Geist Mono, ui-monospace'
    fontSize: '1.35rem'
    fontWeight: 600
    lineHeight: 1.2
  label:
    fontFamily: 'Geist Sans, ui-sans-serif, system-ui'
    fontSize: '0.68rem'
    fontWeight: 400
    letterSpacing: '0.05em'
rounded:
  xs: '2px'
spacing:
  sm: '0.75rem'
  md: '1.25rem'
  lg: '2rem'
components:
  placa-tecnica:
    backgroundColor: '{colors.navy-recuo}'
    textColor: '{colors.azul-claro-texto}'
    rounded: '{rounded.xs}'
    padding: '24px'
  botao-solido:
    backgroundColor: '{colors.branco}'
    textColor: '#0f172a'
    rounded: '{rounded.xs}'
  botao-acao:
    backgroundColor: '{colors.azul-acao}'
    textColor: '{colors.branco}'
    rounded: '{rounded.xs}'
  chip-marca:
    backgroundColor: '{colors.navy-card}'
    rounded: '{rounded.xs}'
    padding: '12px'
  botao-icone:
    textColor: '#25d366'
    rounded: '{rounded.xs}'
    size: '44px'
  marca-registro:
    backgroundColor: '{colors.azul-acao}'
    size: '11px'
---

# Design System: Profills Brasil

## Overview

**Creative North Star: "A Prancheta Industrial"**

O site é um desenho técnico vivo. Sobre o navy profundo corre um grid de blueprint; o conteúdo se organiza em placas técnicas, molduras de cota com cantoneiras, réguas tracejadas e specs em fonte mono — como se cada seção tivesse saído da prancheta de um engenheiro da Profills. Nada é decorativo: o tracejado marca fronteira, a cantoneira marca medida, o mono marca dado.

A página respira autoridade industrial sem frieza: as máquinas de inox são as protagonistas (fotos e modelos 3D flutuam direto no navy, emoldurados, nunca engaiolados em caixas brancas), e o azul de ação aparece com parcimônia — hover, CTA, destaque de palavra — para que cada aparição conte.

**Key Characteristics:**

- Fundo navy blueprint com grid pattern; superfícies elevadas por tom, nunca por sombra
- Fronteiras sempre tracejadas; hover promove tracejado → sólido no azul de ação
- Pontas quadradas (2px) em tudo — a estética de precisão da marca
- Dados técnicos em Geist Mono; rótulos uppercase espaçados
- Movimento funcional e discreto, sempre com fallback para `prefers-reduced-motion`

## Colors

Paleta navy monocromática com um único azul de ação — a raridade do accent é o que dá força a ele.

### Primary

- **Azul de Ação** (`oklch(0.6207 0.1894 259.9358)` ≈ #3b80f6): CTAs sólidos (botão "Conhecer" do hero), bordas de hover, cantoneiras das molduras, ícones de spec, palavras destacadas em títulos. Contraste 4.76:1 sobre o navy base.

### Neutral

- **Navy Base** (`oklch(0.2084 0.0417 266.3592)` ≈ rgb(15,23,43)): fundo de toda a home (`.tema-navy`), hero, navbar e footer nas rotas que terminam em navy.
- **Navy Faixa** (`oklch(0.2503 0.0417 266.3592)`, o mesmo tom do Navy Card): faixa elevada que alterna com o navy base a partir das máquinas em destaque. A grade de blueprint passa por cima dela.
- **Navy Card** (`oklch(0.2503 0.0417 266.3592)`): superfície de card elevada (`--card` sob `.tema-navy`), chips de marca.
- **Navy Recuo** (`rgba(15,23,42,0.6)` — `bg-slate-900/60`): fundo das placas técnicas, um passo _abaixo_ da superfície onde estão; escurece para `/85` no hover.
- **Azul Claro de Texto** (`oklch(0.8206 0.0417 262)` ≈ #b6c5e2): todo texto secundário/descritivo sobre navy (`--muted-foreground` sob `.tema-navy`; literal `#b6c5e2` fora dela). Contraste 10:1.
- **Tracejado** (`rgba(148,178,235,0.3)` e sutil `0.22`): a cor de toda linha tracejada — bordas de placa, réguas, separadores de seção.
- **Branco** (#ffffff): títulos e nomes sobre navy; fundo do botão sólido.
- **Tinta Clara** (`oklch(0.2138 0.0019 286.2347)`): foreground das páginas internas claras (Clientes, Projetos, Sobre), que permanecem em light mode.

### Named Rules

**A Regra da Cor Explícita.** Dentro de `.tema-navy`, use os tokens semânticos (`text-muted-foreground`, `bg-card`, `border-border`). Fora dela — no hero, que vive em `bg-secondary` — os tokens resolvem para o tema claro: use cores literais (`#b6c5e2`, `rgba(148,178,235,·)`). A navbar desktop e o footer são a exceção: as cores deles são variáveis do `globals.css` (`--placa-*` e `--rodape-*`), trocadas por um `data-tema` de navy ou claro. A navbar lê a cor do topo da página em `temaDoTopo`; o footer lê a cor do fim em `temaDoPe`, que só difere do topo em Download e Serviços.

**A Regra do Accent Raro.** O Azul de Ação nunca vira fundo de seção nem cor de texto corrido. Ele pontua: um botão, uma borda acesa, uma palavra no título.

## Typography

**Display Font:** Geist Sans (via next/font, fallback ui-sans-serif)
**Body Font:** Geist Sans
**Label/Mono Font:** Geist Mono — exclusiva para dados técnicos, índices e medidas

**Character:** Geométrica e precisa sem ser fria; o extrabold apertado do display dá o peso industrial, o mono dá a credibilidade de instrumento.

### Hierarchy

- **Display** (800, `clamp(1.9rem, 3.9vw, 3.5rem)`, leading 1.06, tracking-tight): título do hero, duas linhas com a segunda em Azul de Ação. Variante compacta `clamp(1.5rem, 7cqi, 2.8rem)` via container query para títulos longos — nunca clipa.
- **Headline** (700, `text-2xl`/`text-3xl`): títulos de seção; palavra destacada recebe Azul de Ação ou sublinhado do Highlighter.
- **Title** (600–650, `text-sm`–`text-base`, branco): nomes de card/placa.
- **Body** (400, `text-sm`–`text-base`, leading relaxed, Azul Claro de Texto): descrições; máximo ~44ch no hero.
- **Data** (Geist Mono 600, `1.35rem`): valores de spec ("até 3.000 un/h"); unidades e prefixos em `text-xs` normal.
- **Label** (400, `0.68rem`, uppercase, tracking-wider, Azul Claro): rótulos de spec ("PRODUÇÃO", "LARGURA DO FILME").

### Named Rules

**A Regra do Leading Depois.** Em `cn()`, `leading-*` sempre _depois_ de `text-[<tamanho arbitrário>]` — o tailwind-merge descarta um leading declarado antes do font-size (classificado como conflito de line-height). Bug real: o hero renderizou meses com leading 1.5 em vez de 1.06.

## Layout

Conteúdo em colunas centradas de `max-w-6xl` (seções) a `max-w-7xl` (mídia larga), `px-4` nas margens. Depois do hero, a home abre em navy base com três blocos seguidos (GT-3000, "Monte sua fábrica" e "Como podemos ajudar") e passa a alternar com a faixa elevada, com régua tracejada na fronteira: máquinas em faixa, embalagens em base, "Praticidade" em faixa e serviços em base. A última seção antes do footer nunca é faixa elevada: ela fica em navy base, para o footer continuar a página em vez de começar outra. Hero limitado a `min(100vh, 880px)` para a seção seguinte entrar no fold. Grids: bento 3×2 para máquinas em destaque, 2→4 colunas para embalagens; cards de uma mesma linha têm sempre a mesma altura (`h-full` + mídia `flex-1` + descrições `line-clamp-2 min-h-[2lh]`). Breakpoints especiais do hero: `min-[900px]` (duas colunas) e `max-[1180px]` (placa compacta).

## Elevation & Depth

**Sistema flat com camadas tonais — sombra zero sobre navy.** Profundidade vem exclusivamente de degraus de tom (base 0.208 → faixa 0.238 → card 0.250 → muted 0.273, e o recuo `slate-900/60` para dentro) mais bordas. Os tokens `--shadow-*` existem para as páginas internas claras; sobre navy são invisíveis e proibidos, menos no botão branco sólido.

### Named Rules

**A Regra da Sombra Zero.** Nenhum `shadow-*`/`drop-shadow` em superfície dentro de tema escuro. Elevação = tom + borda. Se um card parece chapado, suba um degrau de tom — não invente sombra. A única exceção é o botão branco sólido, que leva `shadow-md` (veja Botões).

## Shapes

Pontas quadradas com quebra mínima: `rounded-xs` (2px) em absolutamente tudo — cards, botões, chips, molduras, imagens. Bordas de 1px; a _textura_ da borda carrega significado: **tracejada** = fronteira em repouso, **sólida em Azul de Ação** = estado ativo/hover. Cantoneiras de cota (spans de 8×8px com borda accent em cantos opostos) assinam as molduras de mídia. A marca "+" em mono decora o canto das placas técnicas como marca de registro de prancheta. Onde duas linhas tracejadas se cruzam, a marca é a cruz azul de 11 px do utilitário `marca-registro`.

### Named Rules

**A Regra da Linha Inteira.** Linha divisória vai de borda a borda do que ela divide (tela, trilho ou quadro) ou não existe. Linha recuada dentro de uma superfície é proibida.

**A Regra do Azul com Função.** Sobre linhas, o Azul de Ação só aparece em três lugares: cantoneira de quadro, ponta de cota e cruzamento de linhas. Nunca como enfeite solto.

## Components

### Placa Técnica (benefícios, argumentos, contatos)

- **Superfície:** `bg-slate-900/60`, borda tracejada `rgba(148,178,235,0.3)`, `rounded-xs`, "+" mono no canto superior direito.
- **Hover:** borda tracejada → **sólida** Azul de Ação; fundo escurece para `/85`. Transição `transition-colors duration-300`.
- **Conteúdo:** chip de ícone `bg-accent/10` com ícone accent + título branco; descrição em Azul Claro.
- Usada em: marquee GT-3000.

### Moldura Blueprint (produto clicável com mídia)

- **Quadro:** mídia (foto/carrossel/3D) direto sobre o navy, borda tracejada + cantoneiras accent em cantos opostos; hover clareia a borda para `rgba(148,178,235,0.55)`.
- **Rodapé:** única superfície (`bg-slate-900/60`, borda tracejada sutil sem topo), nome branco + descrição Azul Claro + specs com ícones accent.
- **Uniformidade:** card `flex h-full flex-col`, quadro `flex-1`, descrição `line-clamp-2 min-h-[2lh]`.
- Usada em: bento de Máquinas em Destaque, grid de Nossas Embalagens.

### Card de Processo (Serviços em inox)

- **Estrutura:** foto 4:3 no topo, separada por linha tracejada de borda a borda do card; embaixo, nome branco com seta e uma frase em Azul Claro. Cantoneiras accent em cantos opostos.
- **Hover:** borda tracejada → sólida accent, fundo `slate-900/60` → `/85`, seta desliza 4px e vira accent.
- **Cabeçalho da seção:** título à esquerda com uma palavra em Azul de Ação, descrição curta embaixo e botão branco sólido alinhado à direita, na base do título.
- **Grade:** 4 colunas a partir de 1024 px, 2 colunas abaixo, onde a frase some e fica só o nome.
- Usado em: Serviços Personalizados da home (`servicosPersonalizados.tsx`), um card por processo.

### Trilhos

- **O que são:** duas linhas tracejadas verticais nas bordas da coluna de conteúdo (`max-w-6xl`), com a grade da página passando por trás. Substituem o quadro fechado quando o bloco precisa continuar a página.
- **Faixas:** dentro dos trilhos, cada faixa é separada por linha tracejada de trilho a trilho. Células lado a lado são separadas por linha vertical da altura da faixa.
- **Marca de registro:** todo cruzamento de linha horizontal com trilho ou divisória recebe a cruz azul (`marca-registro`, posicionada com `-top-1.5` e `-left-1.5` ou `-right-1.5`). Abaixo de 1024 px as células empilham e as marcas somem.
- **Fim aberto:** os trilhos terminam na última faixa. O que vem depois (texto legal) fica solto sob uma linha tracejada, sem fechar a caixa.
- Usado em: footer. Combina com a Moldura Blueprint: a moldura fecha um objeto, os trilhos conduzem a página.

### Botão de Ícone

- Quadrado de 44 px, borda tracejada, ícone de 20 px na cor do serviço (WhatsApp em `#25d366` sobre navy e `#128c4a` sobre claro), sem rótulo visível e com `aria-label` completo.
- **Hover e foco:** fundo Azul de Ação cheio, borda sólida, ícone branco.
- Fica na direita da célula, centrado na altura do bloco de texto, com pelo menos 16 px de folga do texto.
- Usado em: WhatsApp de cada setor no footer.

### Botões

- **Sólido sobre navy:** `!bg-white !text-slate-900` explícitos, `rounded-xs`, `shadow-md`, hover `scale-[1.02]` com seta que desliza. Nunca tokens de background.
- **Ação (hero):** fundo Azul de Ação, texto branco, acoplado à placa de specs; hover `bg-accent/90`.
- **Setas de navegação:** quadrado 44px, borda tracejada, fundo `rgba(148,178,235,0.07)`; hover sólido accent.

### Chip de Marca

- `bg-card` + borda tracejada `0.25`, logo monocromática branca (`brightness-0 invert`) a 65% de opacidade → 100% no hover.
- **Hover automático:** overlay de borda accent + brilho pulsam em sequência (ciclo 18s, 2s para cada uma das 9 marcas, keyframes `marca-*-ativa`), sem bloquear o hover real.

### Argumentos com desenho ("Como podemos ajudar")

À esquerda, o desenho de uma estação de envase (`lib/images/home/estacao-envase.webp`) numa Moldura Blueprint com legenda em mono. À direita, título, texto e os três argumentos em lista, separados por linha tracejada. Cada argumento tem uma marca quadrada de 28 px com o número em mono, e a mesma marca aparece sobre a parte do desenho a que ele se refere: 1 no gabinete fechado, 2 no painel, 3 na saída. Uma marca por vez enche de Azul de Ação (keyframe `argumento-ativo`, 4 s cada), e passar o ponteiro num argumento acende a marca dele no desenho. Sem ícone e sem card: substitui os três cards de ícone, que o sistema proíbe. No celular o texto vem antes do desenho.

### CTA "Monte sua fábrica" (assinatura)

Em navy base, logo depois da GT-3000, sem padding vertical próprio: os 80 px acima e abaixo vêm das seções vizinhas. Uma folha só, fechada: placa (`bg-slate-900/60`, borda tracejada nos quatro lados, cantoneiras) dividida por linhas tracejadas de borda a borda. Em cima, a célula de texto (título com uma palavra em Azul de Ação, texto e botão branco) e a célula do desenho isométrico da linha (`lib/images/home/linha-isometrica.webp`), com 240 px de altura e sem legenda. Embaixo, as quatro etapas do projeto, cada uma com um desenho de 84 px (`lib/images/home/etapa-*.webp`) ao lado do número em mono, do nome e de uma linha de texto. São numeradas porque são uma sequência. Nada se move: a seção não tem destaque automático. No celular a célula do desenho desce para baixo do texto e as etapas ficam em duas colunas.

### Carrosséis de card (bento de máquinas)

Sem setas visíveis: cada card alterna máquina↔embalagem sozinho, em intervalos propositalmente diferentes (8–14s) para as trocas não acontecerem em uníssono. Autoplay desligado sob reduced motion.

### Navigation & Footer

Navbar desktop (de 1024 px para cima): a placa flutuante, solta 12 px do topo na coluna de 1216 px, em Navy Card com borda tracejada e duas cantoneiras. Rolando 24 px, ela baixa de 64 para 48 px, vira vidro e o logo recolhe ao símbolo; volta ao tamanho cheio só a 4 px do topo. Com o ponteiro sobre a placa ou um menu aberto, ela não muda de tamanho: a mudança entra quando o ponteiro sai e o menu fecha. Os menus abrem uma gaveta única da largura da placa, e "Monte a sua" fica sempre visível à direita como dois botões brancos. Abaixo de 1024 px, navy em toda rota, inclusive nas claras: barra de abas de 64 px no pé (Início, Máquinas, Montar, Blog e Menu), com Montar no quadrado azul de 50 px no centro, e faixa de 48 px com o logo no topo, que some ao rolar 12 px para baixo e volta ao rolar 12 px para cima. Máquinas, Montar e Menu abrem folhas que sobem por trás da barra; a barra segue tocável e troca a folha. Os itens das duas vêm de `components/layout/navegacao.ts`. Footer em trilhos, sem quadro, na mesma coluna de 1152 px das seções. Primeira faixa: logo, navegação (Máquinas, Serviços, Clientes, Blog, Sobre) e ícones sociais de 20 px sem caixa. Segunda faixa: três setores iguais (Vendas e peças, Suporte técnico, Compras), cada um com nome, e-mail em mono e um Botão de Ícone de WhatsApp. Abaixo dos trilhos, sob uma linha tracejada, o texto legal aberto: ©, CNPJ que copia ao clicar, Política de Privacidade e o logo da Pro-Fills Cartons. O footer tem dois temas, navy e claro, e segue a cor do fim da página (`temaDoPe`): no claro o fundo é branco, o tracejado é navy a 30%, o logo é o colorido e o da Cartons é o de letras navy (`public/profills-cartons-escuro.png`). O contato de Vendas vem de `useContatoComercial()`, porque a Indicação troca o e-mail e o WhatsApp.

## Do's and Don'ts

### Do:

- **Do** separar seções e superfícies com linha tracejada `rgba(148,178,235,0.22–0.3)` — é a assinatura do sistema.
- **Do** usar o hover tracejado→sólido-accent como affordance padrão de interação (mesma gramática das setas do hero).
- **Do** dar fallback estático a toda animação (`useMovimentoReduzido` em JS, `motion-reduce:` em CSS).
- **Do** importar imagens estaticamente (`lib/images/`) e logos de fornecedor com fundo transparente (tratamento `brightness-0 invert` exige).
- **Do** medir uniformidade de cards por linha ao criar grids novos (padrão `flex-1` + `min-h-[2lh]`).
- **Do** alinhar título de seção à esquerda, com uma palavra em Azul de Ação, e pôr a ação à direita na mesma linha.
- **Do** usar trilhos com marca de registro quando o bloco precisa continuar a página, e moldura com cantoneiras quando ele é um objeto fechado.
- **Do** dar a itens irmãos (setores, processos) a mesma largura e a mesma estrutura; hierarquia entre eles vem de ordem, não de tamanho.
- **Do** alinhar footer e seções na mesma coluna (`max-w-6xl`).

### Don't:

- **Don't** usar `bg-background`/`bg-secondary` como superfície de card dentro de navy — vira card invisível (foi o defeito sistêmico que esta linguagem corrigiu).
- **Don't** usar sombras sobre navy, nem borda `border-black/*`.
- **Don't** usar texto branco translúcido (`text-white/60`, `secondary-foreground/50`) para hierarquia — o secundário é o Azul Claro `#b6c5e2`.
- **Don't** usar gradientes de fade como transição entre seções — fronteira aqui é linha, não névoa.
- **Don't** arredondar além de `rounded-xs` (2px); `rounded-lg`/`full` quebram a estética de prancheta.
- **Don't** centralizar título, texto e botão de uma seção em coluna — é o padrão de template que esta linguagem substituiu.
- **Don't** fechar o footer ou a última seção numa caixa, nem pôr faixa elevada logo acima do footer: o fim da página vira um card avulso.
- **Don't** repetir ícone em quadradinho `bg-accent/10` + título + duas linhas em três cards iguais.
- **Don't** pôr um botão maior que os irmãos dentro de uma grade de células iguais: ele empurra as outras e quebra o alinhamento.
- **Don't** recuar linha divisória dentro de card, quadro ou seção (A Regra da Linha Inteira).
- **Don't** declarar `leading-*` antes de `text-[...]` arbitrário dentro de `cn()` (A Regra do Leading Depois).
