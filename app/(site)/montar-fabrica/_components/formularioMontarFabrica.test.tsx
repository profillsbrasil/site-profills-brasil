import { fireEvent, render, screen } from '@testing-library/react';

import FormularioMontarFabrica from './formularioMontarFabrica';
import { expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({ default: 'img' }));

it('enviar em branco acusa os cinco campos em português', async () => {
  render(<FormularioMontarFabrica />);

  fireEvent.click(screen.getByRole('button', { name: /Solicitar Orçamento/ }));

  expect(await screen.findByText('Telefone é obrigatório')).toBeVisible();

  for (const aviso of [
    'Nome é obrigatório',
    'Empresa é obrigatória',
    'E-mail é obrigatório',
    'Mensagem é obrigatória'
  ]) {
    expect(screen.getByText(aviso)).toBeVisible();
  }
});
