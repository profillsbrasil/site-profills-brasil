# 0007. As máquinas vivem num registry TypeScript por slug, uma ficha por arquivo, com a ficha técnica em pares de rótulo e valor

Data: 2026-08-13 · Status: aceito · PR #25

## Contexto

O Catálogo de Máquinas Profills 2026 tem 35 fichas. Cada ficha traz texto de venda, aplicações, SEO e duas tabelas técnicas, uma da máquina e outra da embalagem. Os campos técnicos mudam de uma família para outra, e o catálogo usa três modelos de tabela de embalagem. Quando um dado falta, o catálogo omite a linha.

Antes, o site guardava 33 máquinas num array de 643 linhas (`maquinasData.ts`), com colunas fixas e URL por id numérico. Um JSON sem uso (`lib/catalogo_completo_maquinas.json`) repetia parte dos dados.

## Decisão

1. Cada máquina é um arquivo `lib/data/maquinas/<slug>.ts` que exporta um `MaquinaCatalogo`. O `index.ts` junta as 35 em `maquinasCatalogo`, e `getMaquinaBySlug` resolve uma delas.
2. O slug vem do catálogo e é a chave da máquina em todo lugar. Ele forma a URL `/maquinas/<slug>`, o nome das fotos em `lib/images/catalogo2026/maquinas/` e `lib/images/catalogo2026/embalagens/`, e a referência de máquina que os posts do blog guardam no banco.
3. `specsMaquina` e `specsEmbalagem` são listas de `{ rotulo, valor }` com o texto do catálogo. Campo que o catálogo não tem fica fora da lista, e a página nunca mostra linha vazia nem "N/A".
4. Só ganha campo tipado o dado que o código compara. `capacidadeMaxima` alimenta o NumberTicker e a ordem das Relacionadas. `embalagensCompativeis` alimenta o filtro da listagem, as Relacionadas e as páginas por embalagem. A capacidade continua também como texto em `specsMaquina`.

## Alternativas rejeitadas

- **Array único com colunas fixas**, como o `maquinasData.ts`. Com 35 fichas completas, o arquivo ficaria ilegível. As colunas fixas obrigariam a inventar valor, ou a mostrar célula vazia, nas famílias que não têm o campo.
- **Id numérico na URL**. As 3 máquinas novas do catálogo não tinham id, e o catálogo já define para cada ficha um slug com os termos de busca.
- **Prefixo de função no nome do arquivo de imagem** (`hero_<slug>`, `embalagem_<slug>`), como pede o catálogo. A convenção dele serve a uma pasta única de CMS. Aqui a pasta já separa máquina de embalagem, e o import estático esconde o nome do arquivo.

## Consequências

- Mudar uma ficha pede commit e deploy. Máquina não tem admin, ao contrário do post do blog (ADR 0003).
- `integridade.test.ts` trava slug único, SEO preenchido, specs e foto nas máquinas `padrao`, `.glb` existente e redirect para todo `legacyId`. `assets.test.ts` trava as fotos por slug.
- Um dado técnico que precise de filtro ou ordenação vira campo tipado novo, e o texto dele continua em `specsMaquina`.
- `redirects.ts` mapeia os ids antigos 1 a 33 para o slug sem importar imagem, porque o `next.config.ts` importa esse arquivo. O id 18, que saiu do catálogo, vai para `/maquinas`.
- Trocar o slug de uma máquina publicada quebra a URL indexada. O bloco de máquina dos posts que guardam o slug antigo some da leitura pública sem aviso, e só a prévia do admin mostra "Máquina não encontrada". Se a máquina estiver nos destaques da home, o build falha. `redirects.ts` só cobre id numérico, então um slug renomeado pede redirect próprio no `next.config.ts`.
