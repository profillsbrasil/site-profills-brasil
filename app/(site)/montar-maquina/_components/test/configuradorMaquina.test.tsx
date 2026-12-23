import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import ConfiguradorMaquina from '../configuradorMaquina';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({ default: 'img' }));

vi.mock('@/components/layout/gridPatternBg', () => ({
  GridPattern: () => null
}));

vi.mock('@/components/magicui/highlighter', () => ({
  Highlighter: ({ children }: { children: React.ReactNode }) => <>{children}</>
}));

vi.mock('@/lib/analytics/indicacao', () => ({
  registrarLeadIndicacao: vi.fn()
}));

const PEDIR = 'Solicitar Orçamento Personalizado';

async function escolher(embalagem: string, produto: string) {
  const user = userEvent.setup();

  render(<ConfiguradorMaquina />);
  await user.click(screen.getByRole('button', { name: embalagem }));
  await user.click(screen.getByRole('button', { name: produto }));

  return user;
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('ConfiguradorMaquina', () => {
  it('com máquina que aceita os dois, leva à ficha', async () => {
    await escolher('Garrafa', 'Líquidos');

    expect(
      screen.getByRole('link', { name: 'Ver mais sobre esta máquina' })
    ).toHaveAttribute(
      'href',
      '/maquinas/envasadora-horizontal-tribloc-frascos'
    );
    expect(screen.queryByRole('button', { name: PEDIR })).toBeNull();
  });

  it('sem máquina que aceite os dois, o orçamento vai com os nomes da tela', async () => {
    const enviar = vi.fn(async () =>
      Response.json({ success: true, indicacao: null })
    );

    vi.stubGlobal('fetch', enviar);

    const user = await escolher('Garrafa', 'Pó');

    await user.type(screen.getByLabelText('Nome *'), 'Pessoa de Teste');
    await user.type(screen.getByLabelText('E-mail *'), 'teste@example.com');
    await user.type(
      screen.getByLabelText(/Detalhes do seu produto/),
      'Suplemento em pó, 500 g'
    );
    await user.click(screen.getByRole('button', { name: PEDIR }));

    await waitFor(() => expect(enviar).toHaveBeenCalledTimes(1));
    expect(enviar).toHaveBeenCalledWith(
      '/api/montar-maquina',
      expect.objectContaining({
        body: expect.stringContaining(
          '"selectedPackaging":"Garrafa","selectedProductType":"Pó"'
        )
      })
    );
    await waitFor(() =>
      expect(screen.getByLabelText('Nome *')).toHaveValue('')
    );
  });

  it('a opção escolhida é anunciada e se escolhe pelo teclado', async () => {
    const user = userEvent.setup();

    render(<ConfiguradorMaquina />);

    const pouch = screen.getByRole('button', { name: 'Pouch' });

    expect(pouch).toHaveAttribute('aria-pressed', 'false');
    pouch.focus();
    await user.keyboard('{Enter}');
    expect(pouch).toHaveAttribute('aria-pressed', 'true');
  });
});
