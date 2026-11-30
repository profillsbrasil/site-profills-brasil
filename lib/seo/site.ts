import { CONTATO_PADRAO } from '@/lib/data/contatos';

/**
 * Origem canônica, sem barra final: www.profills.com. O apex profills.com
 * responde 308 para ela; profills.com.br é legado e não serve HTTPS.
 */
export const SITE_URL = (
  process.env.SITE_URL || 'https://www.profills.com'
).replace(/\/$/, '');

export const SITE_NAME = 'Profills Brasil';

export const SITE_DESCRIPTION =
  'Fabricante de envasadoras e embaladoras para líquidos, pastosos, pós e sólidos. Projetamos a linha inteira, do sachê ao fim de linha, e a planta da fábrica.';

export const SITE_LOCALE = 'pt_BR';

export const CNPJ = '22.198.308/0001-26';

export const RAZAO_SOCIAL = 'Profills Brasil Indústria e Fabricação Ltda';

export const TELEFONE_VENDAS = `+${CONTATO_PADRAO.vendas.telefone}`;

export const EMAIL_COMERCIAL = CONTATO_PADRAO.vendas.email;

export const REDES_SOCIAIS = [
  'https://www.facebook.com/profillsbrasil/',
  'https://www.instagram.com/profillsdobrasil/',
  'https://www.linkedin.com/company/profillsdobrasil/',
  'https://www.youtube.com/channel/UCQhaNOzqbkYnZlknSd79zEw',
  'https://www.mfrural.com.br/profills'
];

/** Monta URL absoluta a partir de um path do site. */
export function urlAbsoluta(path = '/') {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

/** Card social padrão, gerado por app/opengraph-image.tsx. */
export const OG_IMAGE = '/opengraph-image';
