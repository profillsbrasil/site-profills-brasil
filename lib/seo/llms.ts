import { CONTATO_PADRAO } from '@/lib/data/contatos';
import { maquinasCatalogo } from '@/lib/data/maquinas';
import { familiasEmbalagem } from '@/lib/data/maquinas/familias';

import { RAZAO_SOCIAL, SITE_DESCRIPTION, SITE_NAME, urlAbsoluta } from './site';

const paginas = [
  {
    path: '/maquinas',
    nome: 'Catálogo de máquinas',
    resumo: 'as máquinas com embalagem, tipo de produto e capacidade'
  },
  {
    path: '/montar-maquina',
    nome: 'Monte sua máquina',
    resumo: 'escolha da envasadora pela embalagem e pelo produto'
  },
  {
    path: '/montar-fabrica',
    nome: 'Monte sua fábrica',
    resumo: 'projeto da linha completa e do layout fabril'
  },
  {
    path: '/servicos-personalizados',
    nome: 'Serviços personalizados',
    resumo: 'projetos especiais e serviços industriais sob medida'
  },
  {
    path: '/sobre',
    nome: 'Sobre a Profills',
    resumo: 'estrutura, certificações e perguntas frequentes'
  },
  {
    path: '/clientes',
    nome: 'Clientes',
    resumo: 'empresas que operam máquinas Profills'
  },
  {
    path: '/download',
    nome: 'Catálogo 2026',
    resumo: 'pedido do catálogo em PDF'
  },
  {
    path: '/blog',
    nome: 'Blog',
    resumo: 'artigos sobre embalagem, envase e mercado'
  }
];

const linha = (nome: string, path: string, resumo: string) =>
  `- [${nome}](${urlAbsoluta(path)}): ${resumo}`;

/** Texto de /llms.txt: o índice do site no formato llmstxt.org. */
export function montarLlmsTxt() {
  const maquinas = maquinasCatalogo.map((maquina) =>
    linha(
      maquina.nomeCompleto,
      `/maquinas/${maquina.slug}`,
      maquina.seo.descricao
    )
  );

  return [
    `# ${SITE_NAME}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `${RAZAO_SOCIAL}, com matriz em Curitiba (PR) e fábrica em Cerqueira César (SP). O conteúdo do site é em português do Brasil. A venda é sob orçamento, sem preço de tabela.`,
    '',
    '## Páginas principais',
    '',
    ...paginas.map((pagina) => linha(pagina.nome, pagina.path, pagina.resumo)),
    '',
    '## Máquinas por embalagem',
    '',
    ...familiasEmbalagem.map((familia) =>
      linha(
        familia.titulo,
        `/maquinas/embalagem/${familia.slug}`,
        familia.seo.descricao
      )
    ),
    '',
    '## Máquinas',
    '',
    ...maquinas,
    '',
    '## Contato',
    '',
    `- Vendas: ${CONTATO_PADRAO.vendas.email}`,
    `- Suporte: ${CONTATO_PADRAO.suporte.email}`,
    ''
  ].join('\n');
}
