# site-profills-brasil

Site institucional da Profills Brasil, em [www.profills.com](https://www.profills.com). Apresenta as máquinas, publica o blog e envia os Leads dos formulários ao time comercial.

## Rodar

```bash
bun install
cp .env.example .env
bun dev
```

Sem `DATABASE_URL`, o `bun dev` usa um banco local em `.dados/pglite`. Sem as variáveis `GMAIL_*`, os formulários não enviam e-mail.

Antes do push, o lefthook roda `bun run tipos` e `bun run test`.

## Documentação

| Documento                       | Conteúdo                                           |
| ------------------------------- | -------------------------------------------------- |
| `CLAUDE.md`                     | Mapa do repo, onde colocar cada coisa e armadilhas |
| `GLOSSARY.md`                   | Termos do domínio                                  |
| `docs/adr/`                     | Decisões de arquitetura                            |
| `docs/indicacao-verificacao.md` | Como testar a Indicação e ler os números           |
| `PRODUCT.md` e `DESIGN.md`      | Marca, voz e sistema visual                        |
| `docs/agents/`                  | Configuração das skills de engenharia              |

Spec, plano e trabalho em aberto ficam nas issues do GitHub.
