import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import FormularioMontarFabrica from './formularioMontarFabrica';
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

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('FormularioMontarFabrica', () => {
  it('liga cada erro ao campo dele', async () => {
    render(<FormularioMontarFabrica />);

    await userEvent.click(
      screen.getByRole('button', { name: 'Solicitar Orçamento' })
    );

    for (const [campo, erro] of [
      ['Nome completo', 'Nome é obrigatório'],
      ['Empresa', 'Empresa é obrigatória'],
      ['E-mail', 'E-mail é obrigatório'],
      ['Telefone', 'Telefone é obrigatório'],
      ['Conte-nos sobre seu projeto', 'Mensagem é obrigatória']
    ] as const) {
      const entrada = await screen.findByLabelText(campo);

      await waitFor(() => {
        expect(entrada).toBeInvalid();
      });
      expect(entrada).toHaveAccessibleDescription(erro);
    }
  });

  it('Enter num campo envia o pedido', async () => {
    const enviar = vi.fn(async () =>
      Response.json({ success: true, indicacao: null })
    );

    vi.stubGlobal('fetch', enviar);

    const user = userEvent.setup();

    render(<FormularioMontarFabrica />);
    await user.type(
      screen.getByLabelText('Conte-nos sobre seu projeto'),
      'Fábrica de sachês de café'
    );
    await user.type(screen.getByLabelText('Nome completo'), 'Teste Unitário');
    await user.type(screen.getByLabelText('Empresa'), 'Café Teste');
    await user.type(screen.getByLabelText('E-mail'), 'teste@example.com');
    await user.type(screen.getByLabelText('Telefone'), '4133334444{Enter}');

    await waitFor(() => {
      expect(enviar).toHaveBeenCalledTimes(1);
    });
  });
});
