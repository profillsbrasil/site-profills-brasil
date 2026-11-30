# Footer em trilhos e seção de serviços da home

**Data:** 2026-11-30 · **Status:** implementado, escolhido pelo dono em protótipos lado a lado

## Problema

O footer era centralizado, com três cards iguais, ícones sociais de 40 px e nenhuma das peças que dão identidade ao resto do site. Não tinha navegação. A seção "Serviços Personalizados" da home ficava numa faixa de navy mais claro, que criava uma divisão de cor logo acima do footer.

## Decisão

### Footer (`components/layout/footer.tsx`)

- **Trilhos, sem quadro.** Duas linhas tracejadas verticais nas bordas da coluna de 1152 px, a mesma das seções. O footer em quadro fechado foi implementado e descartado: parecia um card avulso.
- **Três faixas.** Logo, navegação e redes; os três setores; o texto legal, aberto abaixo dos trilhos sob uma linha tracejada.
- **Setores iguais.** Vendas e peças, Suporte técnico e Compras têm a mesma largura e a mesma estrutura: nome, e-mail e um botão de ícone de WhatsApp de 44 px. Um botão azul maior só em Vendas foi implementado e descartado, porque desalinhava as outras células.
- **Marca de registro.** Cruz azul de 11 px em cada cruzamento de linhas, no utilitário `marca-registro` do `globals.css`.
- **Dois temas.** `temaDoPe(pathname)` devolve navy ou claro pela cor do fim da página. Em Download e Serviços o topo é navy e o fim é branco, por isso o footer não reusa `temaDoTopo`. As cores são as variáveis `--rodape-*`.
- **Logo da Cartons.** `public/profills-cartons-escuro.png` é a versão de letras navy para o tema claro, derivada do original por troca de cor.
- **Navegação.** Máquinas, Serviços, Clientes, Blog e Sobre. Projetos ficou de fora porque não existe a página `/projetos`.

### Serviços da home (`app/(site)/(home)/_components/servicosPersonalizados.tsx`)

- Quatro cards, um por processo (corte a laser, dobra e corte CNC, usinagem CNC, soldagem), com as fotos do menu Serviços.
- Título à esquerda com uma palavra em azul, botão branco à direita.
- A faixa elevada saiu: a seção fica em navy base e o footer continua a página.

## Regras que saíram daqui

Estão no `DESIGN.md`: A Regra da Linha Inteira, A Regra do Azul com Função, os componentes Trilhos, Botão de Ícone e Card de Processo, e os itens novos de Do e Don't.

O CNPJ do footer vem de `lib/seo/site.ts`, a mesma origem da Política de Privacidade.

## Em aberto

- O logo da Pro-Fills Cartons aponta para `#`.
- Suporte e Compras usam o mesmo WhatsApp de Vendas (`lib/data/contatos.ts`).
- O `2026-07-28-footer-whatsapp-design.md` descreve o footer anterior. Continuam valendo dele o WhatsApp sem número visível e as mensagens por setor.
