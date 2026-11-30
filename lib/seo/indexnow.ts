import { logger } from '@/lib/utils/logger';

import { SITE_URL, urlAbsoluta } from './site';

const ENDPOINT = 'https://api.indexnow.org/indexnow';

const FORMATO_DA_CHAVE = /^[A-Za-z0-9-]{8,128}$/;

/** Chave do IndexNow, ou null quando `INDEXNOW_KEY` falta ou foge do formato. */
export function chaveIndexNow() {
  const chave = process.env.INDEXNOW_KEY?.trim() ?? '';

  return FORMATO_DA_CHAVE.test(chave) ? chave : null;
}

/**
 * Avisa o IndexNow (Bing e os buscadores que leem dele) que estes caminhos
 * mudaram. Sem chave não faz nada, e falha de rede vira só um aviso no log:
 * quem chama nunca depende da resposta.
 */
export async function avisarIndexNow(caminhos: string[]) {
  const chave = chaveIndexNow();

  if (!chave || caminhos.length === 0) return false;

  try {
    const resposta = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(SITE_URL).host,
        key: chave,
        keyLocation: urlAbsoluta('/indexnow.txt'),
        urlList: caminhos.map((caminho) => urlAbsoluta(caminho))
      }),
      signal: AbortSignal.timeout(5000)
    });

    if (!resposta.ok) {
      logger.warn(`IndexNow respondeu ${resposta.status}`);
    }

    return resposta.ok;
  } catch (erro) {
    logger.warn('IndexNow fora do ar', erro);

    return false;
  }
}
