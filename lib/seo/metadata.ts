import type { Metadata } from 'next';

import { OG_IMAGE, SITE_LOCALE, SITE_NAME } from './site';

const CARD_SOCIAL = {
  url: OG_IMAGE,
  width: 1200,
  height: 630,
  alt: 'Profills Brasil: máquinas envasadoras e embaladoras industriais'
};

const LIMITE_TITULO = 60;

const LIMITE_DESCRICAO = 160;

/**
 * Título da aba. O template do layout acrescenta a marca; quando a soma passa
 * de 60 caracteres, o título sai sozinho para o buscador não cortar.
 */
export function tituloDaAba(titulo: string) {
  const comMarca = `${titulo} | ${SITE_NAME}`;

  return comMarca.length > LIMITE_TITULO ? { absolute: titulo } : titulo;
}

/** Descrição para a meta tag, cortada na última palavra que cabe em 160. */
export function descricaoDaMeta(descricao: string) {
  const texto = descricao.trim();

  if (texto.length <= LIMITE_DESCRICAO) return texto;

  const corte = texto.slice(0, LIMITE_DESCRICAO - 1);
  const ultimoEspaco = corte.lastIndexOf(' ');

  return `${corte.slice(0, ultimoEspaco).replace(/[,;:.]$/, '')}…`;
}

/**
 * Metadata de uma página do site. Declarar `openGraph` num segmento filho
 * substitui o objeto inteiro herdado do layout: imagem, siteName e locale
 * somem juntos, e o template de título não se aplica ao og:title. Por isso os
 * quatro voltam aqui, em toda página.
 */
export function metadataDaPagina({
  titulo,
  descricao,
  path
}: {
  titulo: string;
  descricao: string;
  path: string;
}) {
  const tituloComMarca = `${titulo} | ${SITE_NAME}`;

  const metadata: Metadata = {
    title: tituloDaAba(titulo),
    description: descricao,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      url: path,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      title: tituloComMarca,
      description: descricao,
      images: [CARD_SOCIAL]
    },
    twitter: {
      card: 'summary_large_image',
      title: tituloComMarca,
      description: descricao,
      images: [CARD_SOCIAL.url]
    }
  };

  return metadata;
}
