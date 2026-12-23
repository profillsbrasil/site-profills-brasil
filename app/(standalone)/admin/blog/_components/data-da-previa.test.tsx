import type { PostGuardado } from '@/lib/blog/tipos';
import { render, screen, within } from '@testing-library/react';

import { EditorBlog } from './editor-blog';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

vi.mock('../acoes', () => ({ gravarPost: vi.fn() }));

vi.mock('../../entrar/acoes', () => ({ sairDoAdmin: vi.fn() }));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
  usePathname: () => '/admin/blog/recesso'
}));

vi.mock('next/image', () => ({ default: () => null }));

const base = {
  slug: 'recesso',
  versao: 1,
  criadoEm: '2026-10-01T12:00:00.000Z',
  atualizadoEm: '2026-10-05T12:00:00.000Z',
  post: {
    assunto: 'aviso',
    titulo: 'Recesso',
    resumo: 'A fábrica para no fim do ano.',
    capa: null,
    linhas: []
  }
} satisfies Omit<PostGuardado, 'estado' | 'publicadoEm'>;

const casos: [string, PostGuardado, string][] = [
  [
    'publicado, a data da publicação',
    { ...base, estado: 'publicado', publicadoEm: '2026-10-05T12:00:00.000Z' },
    '05 out 2026'
  ],
  [
    'rascunho, a data de hoje',
    { ...base, estado: 'rascunho', publicadoEm: null },
    '22 dez 2026'
  ]
];

beforeEach(() => {
  vi.useFakeTimers({ now: new Date('2026-12-22T15:00:00.000Z') });
});

afterEach(() => {
  vi.useRealTimers();
});

it.each(casos)('a prévia mostra, no post %s', (_, inicial, esperado) => {
  render(
    <EditorBlog
      inicial={inicial}
      totais={{ posts: 1, publicados: 0, rascunhos: 1, imagens: 0 }}
      usuario='profills'
    />
  );

  const previa = screen.getByRole('region', { name: 'Como fica no site' });

  expect(within(previa).getByText(esperado)).toBeInTheDocument();
});
