import type { MetadataRoute } from 'next';
import { unstable_rethrow } from 'next/navigation';

import { listarPublicados } from '@/lib/blog/leitura';
import { maquinasCatalogo } from '@/lib/data/maquinas';
import { familiasEmbalagem } from '@/lib/data/maquinas/familias';
import { SITE_URL } from '@/lib/seo/site';
import { logger } from '@/lib/utils/logger';

const rotasEstaticas = [
  '/',
  '/maquinas',
  '/montar-fabrica',
  '/montar-maquina',
  '/servicos-personalizados',
  '/sobre',
  '/clientes',
  '/download',
  '/blog',
  '/politica-de-privacidade',
  '/projetos/profills-hub',
  '/projetos/profills-erp',
  '/projetos/profills-bank',
  '/projetos/profills-locacao',
  '/projetos/profills-marketplace',
  '/projetos/profills-pd',
  '/projetos/profills-school',
  '/projetos/profills-sustentabilidade'
];

async function postsDoBlog() {
  try {
    const posts = await listarPublicados();

    const entradas: MetadataRoute.Sitemap = posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.atualizadoEm)
    }));

    return entradas;
  } catch (erro) {
    unstable_rethrow(erro);
    logger.error('Banco do blog fora ao montar o sitemap', erro);

    const vazio: MetadataRoute.Sitemap = [];

    return vazio;
  }
}

/**
 * Só o post do blog leva `lastModified`, que vem do banco. Página estática e
 * máquina saem sem data: uma data que muda a cada geração faz o buscador
 * desconsiderar todas, inclusive as verdadeiras.
 */
export default async function sitemap() {
  const mapa: MetadataRoute.Sitemap = [
    ...rotasEstaticas.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...familiasEmbalagem.map((familia) => ({
      url: `${SITE_URL}/maquinas/embalagem/${familia.slug}`
    })),
    ...maquinasCatalogo.map((maquina) => ({
      url: `${SITE_URL}/maquinas/${maquina.slug}`
    })),
    ...(await postsDoBlog())
  ];

  return mapa;
}
