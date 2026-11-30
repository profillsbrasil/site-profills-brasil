import robots from '@/app/robots';
import sitemap from '@/app/sitemap';
import { listarPublicados } from '@/lib/blog/leitura';
import type { ResumoPublicado } from '@/lib/blog/tipos';
import { maquinasCatalogo } from '@/lib/data/maquinas';
import {
  familiasEmbalagem,
  maquinasDaFamilia
} from '@/lib/data/maquinas/familias';
import { montarLlmsTxt } from '@/lib/seo/llms';
import {
  descricaoDaMeta,
  metadataDaPagina,
  tituloDaAba
} from '@/lib/seo/metadata';
import {
  breadcrumbSchema,
  catalogoSchema,
  faqSchema,
  maquinaSchema,
  organizacaoSchema,
  websiteSchema
} from '@/lib/seo/schemas';
import { CNPJ, RAZAO_SOCIAL, SITE_DESCRIPTION, SITE_URL } from '@/lib/seo/site';

import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/lib/blog/leitura', () => ({ listarPublicados: vi.fn() }));

const postPublicado: ResumoPublicado = {
  slug: 'gt-ganha-troca-de-formato',
  publicadoEm: '2026-11-10T13:00:00.000Z',
  atualizadoEm: '2026-11-12T09:30:00.000Z',
  titulo: 'GT ganha troca de formato',
  resumo: 'Resumo',
  assunto: 'maquina',
  capa: null
};

beforeEach(() => {
  vi.mocked(listarPublicados).mockReset();
  vi.mocked(listarPublicados).mockResolvedValue([postPublicado]);
});

const urlsDoSitemap = async () => (await sitemap()).map((e) => e.url);

describe('sitemap', () => {
  let urls: string[];

  beforeEach(async () => {
    urls = await urlsDoSitemap();
  });

  it('lista as 35 máquinas do registry', () => {
    for (const maquina of maquinasCatalogo) {
      expect(urls).toContain(`${SITE_URL}/maquinas/${maquina.slug}`);
    }
  });

  it('não repete URL', () => {
    expect(new Set(urls).size).toBe(urls.length);
  });

  it('deixa de fora a landing noindex do sorteio', () => {
    expect(urls.some((url) => url.includes('sorteio'))).toBe(false);
  });

  it('usa o host canônico em toda entrada', () => {
    for (const url of urls) expect(url.startsWith(SITE_URL)).toBe(true);
  });

  it('lista o blog e os posts publicados', () => {
    expect(urls).toContain(`${SITE_URL}/blog`);
    expect(urls).toContain(`${SITE_URL}/blog/gt-ganha-troca-de-formato`);
  });

  it('dá ao post a data da última edição', async () => {
    const entrada = (await sitemap()).find(
      (e) => e.url === `${SITE_URL}/blog/gt-ganha-troca-de-formato`
    );

    expect(entrada?.lastModified).toEqual(new Date('2026-11-12T09:30:00.000Z'));
  });

  it('com o banco fora, as páginas fixas e as máquinas continuam saindo', async () => {
    vi.mocked(listarPublicados).mockRejectedValue(new Error('ECONNREFUSED'));
    vi.spyOn(console, 'error').mockImplementation(() => {});

    const semBanco = await urlsDoSitemap();

    expect(semBanco).toContain(`${SITE_URL}/blog`);
    expect(semBanco).toContain(
      `${SITE_URL}/maquinas/${maquinasCatalogo[0].slug}`
    );
    expect(semBanco.some((u) => u.includes('/blog/'))).toBe(false);
  });
});

describe('robots', () => {
  const regras = robots();

  it('aponta o sitemap no host canônico', () => {
    expect(regras.sitemap).toBe(`${SITE_URL}/sitemap.xml`);
  });

  it('bloqueia a API e mantém a landing de catálogo liberada', () => {
    const rule = Array.isArray(regras.rules) ? regras.rules[0] : regras.rules;
    const disallow = [rule.disallow].flat();
    expect(disallow).toContain('/api/');
    expect(disallow).not.toContain('/download');
  });
});

describe('metadataDaPagina', () => {
  const meta = metadataDaPagina({
    titulo: 'Clientes',
    descricao: 'Marcas que confiam na Profills.',
    path: '/clientes'
  });

  it('faz o canonical apontar para a própria página', () => {
    expect(meta.alternates?.canonical).toBe('/clientes');
  });

  it('repõe o que a declaração de openGraph derruba do layout', () => {
    expect(meta.openGraph?.siteName).toBe('Profills Brasil');
    expect(meta.openGraph).toHaveProperty('locale', 'pt_BR');
    expect(meta.openGraph?.images).toHaveLength(1);
    expect(meta.openGraph?.title).toContain('Profills Brasil');
  });
});

describe('JSON-LD', () => {
  it('liga o WebSite à Organization pelo mesmo @id', () => {
    expect(websiteSchema().publisher).toEqual({
      '@id': organizacaoSchema()['@id']
    });
  });

  it('dá imagem a toda máquina, inclusive às que não têm foto', () => {
    for (const maquina of maquinasCatalogo) {
      const produto = maquinaSchema(maquina);
      expect(produto.name).toBeTruthy();
      expect(produto.description).toBeTruthy();
      expect(String(produto.image).startsWith(SITE_URL)).toBe(true);
    }
  });

  it('numera o breadcrumb a partir de 1 com URL absoluta', () => {
    const trilha = breadcrumbSchema([
      { nome: 'Início', path: '/' },
      { nome: 'Máquinas', path: '/maquinas' }
    ]);

    expect(trilha.itemListElement[0].position).toBe(1);
    expect(trilha.itemListElement[1].item).toBe(`${SITE_URL}/maquinas`);
  });

  it('conta o catálogo inteiro no ItemList', () => {
    const lista = catalogoSchema(maquinasCatalogo);
    expect(lista.numberOfItems).toBe(maquinasCatalogo.length);
  });

  it('junta resposta e tópicos em cada pergunta do FAQ', () => {
    const faq = faqSchema([
      { pergunta: 'Vocês instalam?', resposta: 'Sim.', topicos: ['No local.'] }
    ]);

    expect(faq.mainEntity[0].acceptedAnswer.text).toBe('Sim. No local.');
  });
});

describe('limites de título e descrição', () => {
  it('mantém o template da marca enquanto cabe em 60 caracteres', () => {
    expect(tituloDaAba('Sobre a Profills')).toBe('Sobre a Profills');
  });

  it('solta o título sozinho quando a marca estouraria 60 caracteres', () => {
    const longo = 'Envasadora de sachês 3 soldas para pós e sólidos TC3SC';

    expect(tituloDaAba(longo)).toEqual({ absolute: longo });
  });

  it('corta a descrição na última palavra que cabe em 160', () => {
    const curta = descricaoDaMeta('palavra '.repeat(40));

    expect(curta.length).toBeLessThanOrEqual(160);
    expect(curta.endsWith('palavra…')).toBe(true);
  });

  it('nenhuma máquina passa de 160 caracteres na descrição', () => {
    for (const maquina of maquinasCatalogo) {
      expect(maquina.seo.descricao.length).toBeLessThanOrEqual(160);
    }
  });

  it('a descrição do site cabe em 160 caracteres', () => {
    expect(SITE_DESCRIPTION.length).toBeLessThanOrEqual(160);
  });
});

describe('identidade da empresa', () => {
  it('declara no JSON-LD a razão social e o CNPJ da política de privacidade', () => {
    const org = organizacaoSchema();

    expect(org.taxID).toBe('22.198.308/0001-26');
    expect(org.taxID).toBe(CNPJ);
    expect(org.legalName).toBe(RAZAO_SOCIAL);
  });
});

describe('llms.txt', () => {
  const texto = montarLlmsTxt();

  it('abre com o título e o resumo no formato llmstxt.org', () => {
    const [titulo, , resumo] = texto.split('\n');

    expect(titulo).toBe('# Profills Brasil');
    expect(resumo.startsWith('> ')).toBe(true);
  });

  it('lista todas as máquinas com URL absoluta', () => {
    for (const maquina of maquinasCatalogo) {
      expect(texto).toContain(`(${SITE_URL}/maquinas/${maquina.slug})`);
    }
  });
});

describe('texto das máquinas', () => {
  it('não publica nota interna do cadastro', () => {
    for (const maquina of maquinasCatalogo) {
      expect(JSON.stringify(maquina)).not.toMatch(/cadastrar como|citado na/);
    }
  });
});

describe('famílias por embalagem', () => {
  it('toda família tem duas máquinas ou mais e slug único', () => {
    const slugs = familiasEmbalagem.map((familia) => familia.slug);

    expect(new Set(slugs).size).toBe(slugs.length);

    for (const familia of familiasEmbalagem) {
      expect(maquinasDaFamilia(familia).length).toBeGreaterThanOrEqual(2);
    }
  });

  it('nenhum slug de família colide com slug de máquina', () => {
    for (const familia of familiasEmbalagem) {
      expect(
        maquinasCatalogo.some((maquina) => maquina.slug === familia.slug)
      ).toBe(false);
    }
  });

  it('título e descrição cabem nos limites do buscador', () => {
    for (const familia of familiasEmbalagem) {
      expect(familia.seo.titulo.length).toBeLessThanOrEqual(60);
      expect(familia.seo.descricao.length).toBeLessThanOrEqual(160);
    }
  });

  it('entram no sitemap e no llms.txt', async () => {
    const urls = await urlsDoSitemap();
    const texto = montarLlmsTxt();

    for (const familia of familiasEmbalagem) {
      const url = `${SITE_URL}/maquinas/embalagem/${familia.slug}`;

      expect(urls).toContain(url);
      expect(texto).toContain(`(${url})`);
    }
  });
});
