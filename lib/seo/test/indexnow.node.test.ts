import { avisarIndexNow, chaveIndexNow } from '@/lib/seo/indexnow';
import { SITE_URL } from '@/lib/seo/site';

import { afterEach, describe, expect, it, vi } from 'vitest';

const CHAVE = 'chave-de-teste-1234';

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('IndexNow', () => {
  it('sem chave não chama a rede', async () => {
    const rede = vi.fn();

    vi.stubEnv('INDEXNOW_KEY', '');
    vi.stubGlobal('fetch', rede);

    expect(await avisarIndexNow(['/blog/post'])).toBe(false);
    expect(rede).not.toHaveBeenCalled();
  });

  it('recusa chave fora do formato do protocolo', () => {
    vi.stubEnv('INDEXNOW_KEY', 'curta');

    expect(chaveIndexNow()).toBeNull();
  });

  it('envia as URLs absolutas com a chave e o endereço dela', async () => {
    const rede = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));

    vi.stubEnv('INDEXNOW_KEY', CHAVE);
    vi.stubGlobal('fetch', rede);

    expect(await avisarIndexNow(['/blog/post', '/blog'])).toBe(true);

    const [, pedido] = rede.mock.calls[0];

    expect(JSON.parse(pedido.body)).toEqual({
      host: new URL(SITE_URL).host,
      key: CHAVE,
      keyLocation: `${SITE_URL}/indexnow.txt`,
      urlList: [`${SITE_URL}/blog/post`, `${SITE_URL}/blog`]
    });
  });

  it('rede fora devolve false em vez de lançar', async () => {
    vi.stubEnv('INDEXNOW_KEY', CHAVE);
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('sem rede')));

    expect(await avisarIndexNow(['/blog/post'])).toBe(false);
  });
});
