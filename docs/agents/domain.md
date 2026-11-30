# Docs do domínio

Como as skills de engenharia leem e escrevem a documentação de domínio deste repo.

## Antes de explorar, leia

- **`GLOSSARY.md`**, na raiz: glossário do domínio (Indicação, Vendedor, Contato comercial e os demais).
- **`docs/adr/`**: leia os ADRs da área em que você vai mexer.

Layout de contexto único: um `GLOSSARY.md` e um `docs/adr/` na raiz. Não há `GLOSSARY-MAP.md`.

## Use o vocabulário do glossário

Quando o texto nomear um conceito do domínio (título de issue, proposta de refatoração, hipótese, nome de teste), use o termo como está no `GLOSSARY.md`, e não os sinônimos que ele manda evitar.

Conceito que falta no glossário é sinal: ou o termo é inventado e não pertence ao projeto, ou existe uma lacuna real, que vai para o `/domain-modeling`.

## Aponte conflito com ADR

Se a proposta contraria um ADR, diga isso no texto, com o número do ADR e o motivo para reabrir, em vez de passar por cima em silêncio.

## Quando escrever um ADR

Escreva um ADR só quando as três condições valem:

1. A decisão é cara de reverter.
2. Ela surpreende quem lê o código sem contexto.
3. Houve alternativa real rejeitada.

O que o código, um teste ou uma regra de lint já mostra não vira ADR. Escolha visual vai no `DESIGN.md`.

Formato:

- Arquivo `docs/adr/NNNN-<decisao-em-kebab>.md`, com o próximo número livre.
- Título `# NNNN. <decisão em uma frase>`, e a linha `Data: AAAA-MM-DD · Status: aceito · PR #n`.
- Seções Contexto, Decisão, Alternativas rejeitadas e Consequências. Um ADR, uma decisão, em até 45 linhas.
- O ADR descreve o que o código faz. Quando a decisão muda, escreva um ADR novo e marque o antigo com `Status: substituído pelo NNNN`.

## Onde o resto mora

- Spec, plano e trabalho em aberto ficam em issue do GitHub (`docs/agents/issue-tracker.md`). O repo não guarda spec nem plano em arquivo: depois do merge, o código é a fonte, e a decisão que sobra vira ADR.
- Guia operacional (como verificar, como operar) fica em `docs/<assunto>.md`.
- Doc de um domínio só do código fica ao lado dele, como `components/modelo3d/DocModelos3d.md`.
- Marca e voz ficam em `PRODUCT.md`. Tokens e componentes visuais ficam em `DESIGN.md`.
