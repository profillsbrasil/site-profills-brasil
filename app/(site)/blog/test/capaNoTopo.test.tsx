import { listarPublicados } from '@/lib/blog/leitura';
import type { ResumoPublicado } from '@/lib/blog/tipos';
import { render } from '@testing-library/react';

import BlogPage from '../page';
import { expect, it, vi } from 'vitest';

vi.mock('@/lib/blog/leitura', () => ({ listarPublicados: vi.fn() }));

vi.mock('../_components/fundo-blog', () => ({ FundoBlog: () => null }));

const post = (slug: string) =>
  ({
    slug,
    publicadoEm: '2026-11-10T13:00:00.000Z',
    atualizadoEm: '2026-11-10T13:00:00.000Z',
    titulo: slug,
    resumo: 'Resumo',
    assunto: 'maquina',
    capa: `/blog/${slug}/capa-0123456789.webp`
  }) satisfies ResumoPublicado;

it('só a capa do primeiro destaque baixa sem esperar o lazy', async () => {
  vi.mocked(listarPublicados).mockResolvedValue([
    post('primeiro'),
    post('segundo'),
    post('terceiro')
  ]);

  const { container } = render(
    await BlogPage({ searchParams: Promise.resolve({}) })
  );

  const carregamento = Array.from(container.querySelectorAll('img'), (img) =>
    img.getAttribute('loading')
  );

  expect(carregamento).toEqual([null, 'lazy', 'lazy']);
});
